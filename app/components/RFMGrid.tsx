// app/components/RFMGrid.tsx
'use client'

import { CustomerWithScores } from '@/types'
import { useMemo } from 'react'

interface RFMGridProps {
  gridData: Record<string, CustomerWithScores[]>
  customers: CustomerWithScores[]
  filteredCustomers: CustomerWithScores[]
  selectedIds: Set<number>
  onToggleSelection: (id: number) => void
}

export default function RFMGrid({
  gridData,
  customers,
  filteredCustomers,
  selectedIds,
  onToggleSelection
}: RFMGridProps) {
  // Filtrelenmiş müşteri ID'lerini set'e çevir (hızlı lookup için)
  const filteredCustomerIds = useMemo(() => {
    return new Set(filteredCustomers.map(c => c.id))
  }, [filteredCustomers])

  // Bir hücredeki müşteri sayısını getir
  const getCustomersInCell = (x: number, y: number): CustomerWithScores[] => {
    const key = `${x}-${y}`
    return gridData[key] || []
  }

  // Y ekseni için ters sıralama (5 en üstte, 1 en altta görsel olarak)
  const yAxisLabels = [5, 4, 3, 2, 1]

  // Müşteri sayısına göre gradient renk belirle
  const getCellStyle = (count: number) => {
    if (count === 0) {
      return {
        bg: 'bg-gray-100',
        border: 'border-gray-200',
        text: 'text-gray-400',
        hover: 'hover:bg-gray-200'
      }
    } else if (count <= 2) {
      return {
        bg: 'bg-gradient-to-br from-blue-100 to-blue-200',
        border: 'border-blue-300',
        text: 'text-blue-700',
        hover: 'hover:from-blue-200 hover:to-blue-300'
      }
    } else if (count <= 5) {
      return {
        bg: 'bg-gradient-to-br from-indigo-100 to-indigo-200',
        border: 'border-indigo-300',
        text: 'text-indigo-700',
        hover: 'hover:from-indigo-200 hover:to-indigo-300'
      }
    } else if (count <= 10) {
      return {
        bg: 'bg-gradient-to-br from-purple-100 to-purple-200',
        border: 'border-purple-300',
        text: 'text-purple-700',
        hover: 'hover:from-purple-200 hover:to-purple-300'
      }
    } else {
      return {
        bg: 'bg-gradient-to-br from-pink-100 to-pink-200',
        border: 'border-pink-300',
        text: 'text-pink-700',
        hover: 'hover:from-pink-200 hover:to-pink-300'
      }
    }
  }

  // Filtreler aktif mi kontrol et
  const hasActiveFilters = filteredCustomerIds.size > 0 && filteredCustomerIds.size < customers.length

  return (
    <div className="w-full space-y-4 sm:space-y-6 md:space-y-8 lg:space-y-12">
      {/* Özet İstatistikler - Grid'in ÜSTÜNE taşındı, responsive padding */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
        {/* Toplam Müşteri Card */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 md:p-8 lg:p-10 text-white transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between mb-2 sm:mb-3 md:mb-4">
            <div className="text-blue-100 text-xs sm:text-sm font-medium">Toplam Müşteri</div>
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-1 sm:mb-2">{customers.length}</div>
          <div className="text-blue-100 text-xs">Aktif müşteri sayısı</div>
        </div>

        {/* Dolu Hücreler Card */}
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 md:p-8 lg:p-10 text-white transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between mb-2 sm:mb-3 md:mb-4">
            <div className="text-green-100 text-xs sm:text-sm font-medium">Dolu Hücreler</div>
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-1 sm:mb-2">{Object.keys(gridData).length}</div>
          <div className="text-green-100 text-xs">Veri içeren segmentler</div>
        </div>

        {/* Boş Hücreler Card */}
        <div className="bg-gradient-to-br from-slate-500 to-slate-600 rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 md:p-8 lg:p-10 text-white transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between mb-2 sm:mb-3 md:mb-4">
            <div className="text-slate-100 text-xs sm:text-sm font-medium">Boş Hücreler</div>
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-1 sm:mb-2">{25 - Object.keys(gridData).length}</div>
          <div className="text-slate-100 text-xs">Boş segment sayısı</div>
        </div>
      </div>

      {/* Filtrelenmiş Müşteri Sayısı Göstergesi */}
      {hasActiveFilters && (
        <div className="bg-orange-50 border-2 border-orange-300 rounded-lg sm:rounded-xl p-3 sm:p-4 shadow-md">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs sm:text-sm font-semibold text-orange-800">
                Filtreler Aktif
              </div>
              <div className="text-xs text-orange-600 mt-0.5">
                {filteredCustomers.length} / {customers.length} müşteri gösteriliyor
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Grid Container - Sağa hizalanmış, sol tarafa filtreler için alan, responsive padding */}
      <div className="flex justify-end overflow-x-auto">
        <div className="bg-white/60 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-xl border border-gray-200 p-4 sm:p-6 md:p-8 lg:p-10 w-full min-w-0">
          <div className="relative">
            {/* Üst Başlık - Frequency Score (X ekseni) */}
            <div className="flex items-center mb-3 sm:mb-4 md:mb-6">
              <div className="hidden sm:block w-16 md:w-20 lg:w-24"></div> {/* Sol boşluk - Y ekseni etiketleri için */}
              <div className="flex-1">
                <div className="text-center text-sm sm:text-base font-bold text-gray-800 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Frequency Score (X Ekseni)
                </div>
                <div className="text-center text-xs text-gray-500 mt-1 sm:mt-2">
                  Müşteri alışveriş sıklığı
                </div>
              </div>
            </div>

            {/* Grid ve Y ekseni etiketleri */}
            <div className="flex gap-2 sm:gap-3 md:gap-4">
              {/* Y ekseni etiketleri - Monetary Score - Responsive: Mobilde gizle veya küçült */}
              <div className="hidden sm:flex flex-col-reverse w-16 md:w-20 lg:w-24">
                {/* Monetary Label */}
                <div className="text-xs font-semibold text-gray-600 mb-4 sm:mb-6 text-center h-[80px] sm:h-[100px] md:h-[110px] flex items-end justify-center pb-2 sm:pb-3">
                  <div>
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent font-bold text-xs sm:text-sm">
                      Monetary
                    </div>
                    <div className="text-gray-500 text-xs mt-1 sm:mt-2">Harcama</div>
                  </div>
                </div>

                {/* Y ekseni numaraları - Grid hücreleriyle mükemmel hizalı */}
                <div className="flex-1 flex flex-col-reverse justify-between gap-2 sm:gap-3 md:gap-4">
                  {yAxisLabels.map((y) => (
                    <div
                      key={y}
                      className="flex items-center justify-center flex-shrink-0"
                    >
                      <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm sm:text-base md:text-lg shadow-md">
                        {y}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ana Grid - 5x5 - Responsive gap */}
              <div className="flex-1 space-y-2 sm:space-y-3 md:space-y-4">
                {yAxisLabels.map((y) => (
                  <div key={y} className="grid grid-cols-5 gap-2 sm:gap-3 md:gap-4">
                    {[1, 2, 3, 4, 5].map((x) => {
                      const cellCustomers = getCustomersInCell(x, y)
                      const customerCount = cellCustomers.length
                      const cellStyle = getCellStyle(customerCount)

                      // Bu hücrede filtrelenmiş müşteri var mı?
                      const filteredInCell = cellCustomers.filter(c => filteredCustomerIds.has(c.id))
                      const hasFilteredCustomers = filteredInCell.length > 0
                      const filteredCount = filteredInCell.length

                      return (
                        <div
                          key={`${x}-${y}`}
                          className={`
                            aspect-square
                            border-2
                            rounded-lg sm:rounded-xl
                            p-2 sm:p-3 md:p-4
                            flex flex-col
                            items-center
                            justify-center
                            transition-all
                            duration-300
                            cursor-pointer
                            shadow-md
                            hover:shadow-xl
                            hover:scale-105 sm:hover:scale-110
                            hover:-translate-y-0.5 sm:hover:-translate-y-1
                            ${cellStyle.bg}
                            ${cellStyle.border}
                            ${cellStyle.hover}
                            ${hasActiveFilters && hasFilteredCustomers
                              ? 'ring-2 sm:ring-4 ring-orange-400 ring-opacity-70 shadow-lg border-orange-400'
                              : ''
                            }
                          `}
                          title={`Koordinat: (${x}, ${y}) - Frequency: ${x}, Monetary: ${y} - ${customerCount} müşteri${hasActiveFilters && hasFilteredCustomers ? ` (${filteredCount} filtrelenmiş)` : ''}`}
                        >
                          {/* Müşteri sayısı - Responsive yazı boyutu */}
                          <div className={`text-xl sm:text-2xl md:text-3xl font-extrabold ${cellStyle.text} mb-1 sm:mb-2`}>
                            {customerCount}
                          </div>

                          {/* Filtrelenmiş müşteri sayısını göster - Sadece filtreler aktifse ve bu hücrede filtrelenmiş müşteri varsa */}
                          {hasActiveFilters && hasFilteredCustomers && (
                            <div className="text-[10px] sm:text-xs font-bold text-orange-700 mb-0.5 sm:mb-1 bg-orange-200 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded border border-orange-300 shadow-sm">
                              ✓ {filteredCount}
                            </div>
                          )}

                          {/* Koordinat bilgisi - Responsive padding ve yazı boyutu */}
                          <div className={`
                            text-[9px] sm:text-[10px] md:text-[11px]
                            font-bold 
                            px-1.5 sm:px-2 md:px-3 
                            py-0.5 sm:py-1 md:py-1.5 
                            rounded
                            border
                            mt-0.5 sm:mt-1
                            ${customerCount > 0
                              ? 'bg-white/90 text-gray-800 border-gray-300 shadow-sm'
                              : 'bg-gray-200/80 text-gray-500 border-gray-400'
                            }
                          `}>
                            <span className="text-blue-600 font-extrabold">F</span>
                            <span className="mx-0.5 sm:mx-1">{x}</span>
                            <span className="text-purple-600 font-extrabold mx-1 sm:mx-1.5">·</span>
                            <span className="text-purple-600 font-extrabold">M</span>
                            <span className="ml-0.5">{y}</span>
                          </div>

                          {/* İlk birkaç müşteri ID'sini göster (3 veya daha az müşteri varsa) - Responsive */}
                          {customerCount > 0 && customerCount <= 3 && (
                            <div className="text-xs text-gray-700 mt-1 sm:mt-2 md:mt-3 font-medium space-y-0.5 sm:space-y-1">
                              {cellCustomers.map((c) => {
                                const isFiltered = filteredCustomerIds.has(c.id)
                                const isSelected = selectedIds.has(c.id)
                                const canSelect = isFiltered // Sadece filtrelenmiş müşteriler seçilebilir

                                return (
                                  <div
                                    key={c.id}
                                    className={`
                                      flex items-center gap-1 sm:gap-2 px-1 sm:px-2 py-0.5 sm:py-1 rounded transition-all
                                      ${canSelect ? 'cursor-pointer hover:bg-white/70' : 'cursor-default'}
                                      ${isSelected ? 'bg-green-100 border border-green-400' : ''}
                                    `}
                                    onClick={() => canSelect && onToggleSelection(c.id)}
                                  >
                                    {canSelect && (
                                      <input
                                        type="checkbox"
                                        checked={isSelected}
                                        onChange={() => onToggleSelection(c.id)}
                                        onClick={(e) => e.stopPropagation()}
                                        className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 rounded focus:ring-2 focus:ring-green-500 cursor-pointer"
                                      />
                                    )}
                                    <span
                                      className={`
                                        inline-block px-1 sm:px-2 py-0.5 sm:py-1 rounded text-[9px] sm:text-[10px] font-semibold
                                        ${isFiltered && hasActiveFilters
                                          ? 'bg-orange-200 text-orange-800 border border-orange-300'
                                          : 'bg-white/70 text-gray-700'
                                        }
                                        ${isSelected ? 'ring-1 sm:ring-2 ring-green-500 bg-green-50' : ''}
                                      `}
                                    >
                                      #{c.id}
                                    </span>
                                  </div>
                                )
                              })}
                            </div>
                          )}

                          {/* Çok müşteri varsa göstergesi - Responsive */}
                          {customerCount > 3 && (
                            <div className="text-xs text-gray-700 mt-1 sm:mt-2 md:mt-3 font-medium">
                              <span className="inline-block bg-white/70 px-2 sm:px-3 py-0.5 sm:py-1 rounded text-[9px] sm:text-[10px] font-semibold">
                                {customerCount} müşteri
                              </span>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* X Ekseni Etiketleri (Frequency Score) - Responsive */}
            <div className="flex items-center mt-3 sm:mt-4 md:mt-6">
              <div className="hidden sm:block w-16 md:w-20 lg:w-24"></div> {/* Sol boşluk - Mobilde gizle */}
              <div className="flex-1 grid grid-cols-5 gap-2 sm:gap-3 md:gap-4">
                {[1, 2, 3, 4, 5].map((x) => (
                  <div key={x} className="flex justify-center">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm sm:text-base md:text-lg shadow-md">
                      {x}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}