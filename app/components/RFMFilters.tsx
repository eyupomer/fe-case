// app/components/RFMFilters.tsx
'use client'

import { FilterValues } from '@/types'
import { useState } from 'react'

interface RFMFiltersProps {
  onFilterChange: (filters: FilterValues) => void
  // Min/Max değerleri gösterim için
  minRecency: number
  maxRecency: number
  minFrequency: number
  maxFrequency: number
  minMonetary: number
  maxMonetary: number
}

export default function RFMFilters({
  onFilterChange,
  minRecency,
  maxRecency,
  minFrequency,
  maxFrequency,
  minMonetary,
  maxMonetary,
}: RFMFiltersProps) {
  // Filtre değerlerini state'te tut
  const [filters, setFilters] = useState<FilterValues>({
    recency: { min: minRecency, max: maxRecency },
    frequency: { min: minFrequency, max: maxFrequency },
    monetary: { min: minMonetary, max: maxMonetary },
  })

  // Input değiştiğinde filtreyi güncelle
  const handleInputChange = (
    field: 'recency' | 'frequency' | 'monetary',
    type: 'min' | 'max',
    value: string
  ) => {
    const numValue = value === '' ? (type === 'min' ? 0 : 999999) : Number(value)

    setFilters((prev) => {
      const newFilters = {
        ...prev,
        [field]: {
          ...prev[field],
          [type]: numValue,
        },
      }

      // Parent component'e yeni filtreleri bildir
      onFilterChange(newFilters)

      return newFilters
    })
  }

  // Filtreleri sıfırla
  const resetFilters = () => {
    const defaultFilters: FilterValues = {
      recency: { min: minRecency, max: maxRecency },
      frequency: { min: minFrequency, max: maxFrequency },
      monetary: { min: minMonetary, max: maxMonetary },
    }

    setFilters(defaultFilters)
    onFilterChange(defaultFilters)
  }

  // Filtrelerin aktif olup olmadığını kontrol et
  const hasActiveFilters =
    filters.recency?.min !== minRecency ||
    filters.recency?.max !== maxRecency ||
    filters.frequency?.min !== minFrequency ||
    filters.frequency?.max !== maxFrequency ||
    filters.monetary?.min !== minMonetary ||
    filters.monetary?.max !== maxMonetary

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-xl border border-gray-200 p-4 sm:p-6 md:p-8 w-full lg:max-w-sm lg:sticky lg:top-24">
      {/* Başlık */}
      <div className="mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-1 sm:mb-2">
          Filtreler
        </h2>
        <p className="text-xs sm:text-sm text-gray-500">
          Müşteri verilerini filtreleyin
        </p>
      </div>

      {/* Recency Filtresi */}
      <div className="mb-4 sm:mb-6">
        <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2 sm:mb-3">
          <span className="flex items-center gap-2">
            <span className="text-blue-600">📅</span>
            Recency (Gün)
          </span>
          <span className="text-xs font-normal text-gray-500 block mt-1">
            Son alışverişten bu yana geçen gün sayısı
          </span>
        </label>
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <div>
            <label className="block text-xs text-gray-600 mb-1">Min</label>
            <input
              type="number"
              min={minRecency}
              max={maxRecency}
              value={filters.recency?.min ?? minRecency}
              onChange={(e) => handleInputChange('recency', 'min', e.target.value)}
              className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder={`${minRecency}`}
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Max</label>
            <input
              type="number"
              min={minRecency}
              max={maxRecency}
              value={filters.recency?.max ?? maxRecency}
              onChange={(e) => handleInputChange('recency', 'max', e.target.value)}
              className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder={`${maxRecency}`}
            />
          </div>
        </div>
      </div>

      {/* Frequency Filtresi */}
      <div className="mb-4 sm:mb-6">
        <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2 sm:mb-3">
          <span className="flex items-center gap-2">
            <span className="text-indigo-600">🔄</span>
            Frequency
          </span>
          <span className="text-xs font-normal text-gray-500 block mt-1">
            Toplam alışveriş sayısı
          </span>
        </label>
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <div>
            <label className="block text-xs text-gray-600 mb-1">Min</label>
            <input
              type="number"
              min={minFrequency}
              max={maxFrequency}
              value={filters.frequency?.min ?? minFrequency}
              onChange={(e) => handleInputChange('frequency', 'min', e.target.value)}
              className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder={`${minFrequency}`}
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Max</label>
            <input
              type="number"
              min={minFrequency}
              max={maxFrequency}
              value={filters.frequency?.max ?? maxFrequency}
              onChange={(e) => handleInputChange('frequency', 'max', e.target.value)}
              className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder={`${maxFrequency}`}
            />
          </div>
        </div>
      </div>

      {/* Monetary Filtresi */}
      <div className="mb-4 sm:mb-6">
        <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2 sm:mb-3">
          <span className="flex items-center gap-2">
            <span className="text-green-600">💰</span>
            Monetary (TL)
          </span>
          <span className="text-xs font-normal text-gray-500 block mt-1">
            Toplam harcama miktarı
          </span>
        </label>
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <div>
            <label className="block text-xs text-gray-600 mb-1">Min</label>
            <input
              type="number"
              min={minMonetary}
              max={maxMonetary}
              step="0.01"
              value={filters.monetary?.min ?? minMonetary}
              onChange={(e) => handleInputChange('monetary', 'min', e.target.value)}
              className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
              placeholder={`${minMonetary}`}
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Max</label>
            <input
              type="number"
              min={minMonetary}
              max={maxMonetary}
              step="0.01"
              value={filters.monetary?.max ?? maxMonetary}
              onChange={(e) => handleInputChange('monetary', 'max', e.target.value)}
              className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
              placeholder={`${maxMonetary}`}
            />
          </div>
        </div>
      </div>

      {/* Reset Butonu */}
      <button
        onClick={resetFilters}
        disabled={!hasActiveFilters}
        className={`
          w-full py-2 sm:py-3 px-3 sm:px-4 rounded-lg font-semibold text-sm sm:text-base transition-all duration-200
          ${hasActiveFilters
            ? 'bg-gradient-to-r from-gray-700 to-gray-600 text-white hover:from-gray-600 hover:to-gray-500 shadow-md hover:shadow-lg'
            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }
        `}
      >
        Filtreleri Sıfırla
      </button>

      {/* Aktif Filtre Sayısı Göstergesi */}
      {hasActiveFilters && (
        <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-xs text-blue-700 font-medium">
            ✓ Filtreler aktif - Grid'de vurgulanıyor
          </p>
        </div>
      )}
    </div>
  )
}