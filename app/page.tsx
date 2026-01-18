// app/page.tsx
'use client'

import { CustomerData, FilterValues } from '@/types'
import { calculateCustomerScores, groupCustomersByGrid } from '@/utils/calculateScores'
import RFMGrid from '@/app/components/RFMGrid'
import RFMFilters from '@/app/components/RFMFilters'
import customerData from '@/data/data.json'
import { useState, useMemo } from 'react'

export default function Home() {
  // JSON'dan gelen veriyi CustomerData tipine çevir
  const customers = customerData as CustomerData[]

  // Score'ları hesapla
  const customersWithScores = useMemo(() => {
    return calculateCustomerScores(customers)
  }, [customers])

  // Filtre değerlerini state'te tut - Başlangıçta tüm değerleri kapsayan default filtreler
  const [filters, setFilters] = useState<FilterValues>(() => {
    // Min/Max değerleri hesapla
    const recencies = customers.map(c => c.recency)
    const frequencies = customers.map(c => c.frequency)
    const monetaries = customers.map(c => c.monetary)

    return {
      recency: {
        min: Math.min(...recencies),
        max: Math.max(...recencies),
      },
      frequency: {
        min: Math.min(...frequencies),
        max: Math.max(...frequencies),
      },
      monetary: {
        min: Math.min(...monetaries),
        max: Math.max(...monetaries),
      },
    }
  })

  // Seçilen müşteri ID'lerini tut
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())

  // Loading ve API response state'leri
  const [isLoading, setIsLoading] = useState(false)
  const [apiResponse, setApiResponse] = useState<{
    success: boolean
    message?: string
    error?: string
  } | null>(null)

  // Filtrelenmiş müşterileri hesapla
  const filteredCustomers = useMemo(() => {
    return customersWithScores.filter((customer) => {
      // Recency filtresi
      if (filters.recency) {
        if (
          customer.recency < filters.recency.min ||
          customer.recency > filters.recency.max
        ) {
          return false
        }
      }

      // Frequency filtresi
      if (filters.frequency) {
        if (
          customer.frequency < filters.frequency.min ||
          customer.frequency > filters.frequency.max
        ) {
          return false
        }
      }

      // Monetary filtresi
      if (filters.monetary) {
        if (
          customer.monetary < filters.monetary.min ||
          customer.monetary > filters.monetary.max
        ) {
          return false
        }
      }

      return true
    })
  }, [customersWithScores, filters])

  // Filtrelenmiş verileri grid'e göre grupla
  const gridData = useMemo(() => {
    return groupCustomersByGrid(filteredCustomers)
  }, [filteredCustomers])

  // Min/Max değerleri filtre component'ine gönder
  const minMaxValues = useMemo(() => {
    const recencies = customers.map(c => c.recency)
    const frequencies = customers.map(c => c.frequency)
    const monetaries = customers.map(c => c.monetary)

    return {
      minRecency: Math.min(...recencies),
      maxRecency: Math.max(...recencies),
      minFrequency: Math.min(...frequencies),
      maxFrequency: Math.max(...frequencies),
      minMonetary: Math.min(...monetaries),
      maxMonetary: Math.max(...monetaries),
    }
  }, [customers])

  // Seçim fonksiyonları
  const handleToggleSelection = (id: number) => {
    setSelectedIds((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  // Tüm filtrelenmiş müşterileri seç/kaldır
  const handleSelectAll = () => {
    if (selectedIds.size === filteredCustomers.length && filteredCustomers.length > 0) {
      // Tümünü kaldır
      setSelectedIds(new Set())
    } else {
      // Tümünü seç
      setSelectedIds(new Set(filteredCustomers.map(c => c.id)))
    }
  }

  // API'ye gönderme fonksiyonu
  const handleSendToAPI = async () => {
    if (selectedIds.size === 0) {
      setApiResponse({
        success: false,
        error: 'Lütfen en az bir müşteri seçin',
      })
      return
    }

    setIsLoading(true)
    setApiResponse(null)

    try {
      const response = await fetch('/api/selected-ids', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ids: Array.from(selectedIds),
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setApiResponse({
          success: true,
          message: data.message || 'Başarıyla gönderildi',
        })

        // Başarı mesajını 3 saniye sonra temizle
        setTimeout(() => {
          setApiResponse(null)
        }, 3000)
      } else {
        setApiResponse({
          success: false,
          error: data.error || 'Bir hata oluştu',
        })
      }
    } catch (error) {
      console.error('API Error:', error)
      setApiResponse({
        success: false,
        error: 'API çağrısı başarısız oldu. Lütfen tekrar deneyin.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="bg-indigo-50 flex flex-col p-4 sm:p-6 md:p-8 lg:p-12">
      {/* Header Section */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6 md:py-8">
          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-800 bg-clip-text text-transparent">
              RFM Segmentasyon Arayüzü
            </h1>
          </div>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg ml-0 sm:ml-10 md:ml-13">
            Frequency ve Monetary skorlarına göre müşteri segmentasyonu ve analizi
          </p>
        </div>
      </div>

      {/* Main Content - Grid Layout: Sol taraf filtreler, sağ taraf grid */}
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6 md:py-8 lg:py-12 w-full">
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-8 items-start">
          {/* Sol Taraf - Filtreler */}
          <div className="w-full lg:w-auto lg:flex-shrink-0">
            <RFMFilters
              onFilterChange={setFilters}
              {...minMaxValues}
            />
          </div>

          {/* Sağ Taraf - Grid ve Kontroller */}
          <div className="flex-1 w-full space-y-4 sm:space-y-6">
            {/* Seçim Kontrol Paneli */}
            {filteredCustomers.length > 0 && (
              <div className="bg-white/60 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                    <button
                      onClick={handleSelectAll}
                      className={`
                        px-4 py-2 rounded-lg font-semibold text-sm sm:text-base transition-all duration-200 shadow-md hover:shadow-lg
                        ${selectedIds.size === filteredCustomers.length && filteredCustomers.length > 0
                          ? 'bg-gray-600 text-white hover:bg-gray-700'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                        }
                      `}
                    >
                      {selectedIds.size === filteredCustomers.length && filteredCustomers.length > 0
                        ? 'Tümünü Kaldır'
                        : 'Tümünü Seç'
                      }
                    </button>
                    <div className="text-xs sm:text-sm text-gray-700 flex items-center">
                      <span className="font-semibold text-blue-600">{selectedIds.size}</span>
                      <span className="mx-1">{' / '}</span>
                      <span>{filteredCustomers.length}</span>
                      <span className="ml-1">{' müşteri seçildi'}</span>
                    </div>
                  </div>

                  {/* API'ye gönderme butonu */}
                  <button
                    onClick={handleSendToAPI}
                    disabled={selectedIds.size === 0 || isLoading}
                    className={`
                      px-4 sm:px-6 py-2 rounded-lg font-semibold text-sm sm:text-base transition-all duration-200
                      flex items-center justify-center gap-2 shadow-md hover:shadow-lg
                      ${selectedIds.size === 0 || isLoading
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700'
                      }
                    `}
                  >
                    {isLoading ? (
                      <>
                        <svg className="animate-spin h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Gönderiliyor...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        <span className="hidden sm:inline">Seçilenleri Gönder</span>
                        <span className="sm:hidden">Gönder</span>
                        <span className="hidden sm:inline"> ({selectedIds.size})</span>
                      </>
                    )}
                  </button>
                </div>

                {/* API Response mesajı */}
                {apiResponse && (
                  <div
                    className={`
                      mt-4 p-4 rounded-lg border-2
                      ${apiResponse.success
                        ? 'bg-green-50 border-green-300 text-green-800'
                        : 'bg-red-50 border-red-300 text-red-800'
                      }
                    `}
                  >
                    <div className="flex items-center gap-2">
                      {apiResponse.success ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                      <span className="font-semibold">
                        {apiResponse.success ? apiResponse.message : apiResponse.error}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Grid */}
            <RFMGrid
              gridData={gridData}
              customers={customersWithScores}
              filteredCustomers={filteredCustomers}
              selectedIds={selectedIds}
              onToggleSelection={handleToggleSelection}
            />
          </div>
        </div>
      </div>
    </main>
  )
}