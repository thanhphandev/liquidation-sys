'use client'

import { useState } from 'react'
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import React from 'react'
import { IFilterOptions } from '@/types'

interface CategoryFilterProps {
  onFilterChange: (filters: IFilterOptions) => void
}

interface PriceRange {
  id: string
  label: string
  min: string
  max: string
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ onFilterChange }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [filters, setFilters] = useState<IFilterOptions>({
    price: {
      min: '',
      max: '',
    },
    sortBy: 'newest',
  })

  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('')

  const priceRanges: PriceRange[] = [
    { id: 'all', label: 'Tất cả', min: '', max: '' },
    { id: 'under100k', label: 'Dưới 100K', min: '0', max: '100000' },
    { id: '100k-300k', label: '100K ~ 300K', min: '100000', max: '300000' },
    { id: '300k-500k', label: '300K ~ 500K', min: '300000', max: '500000' },
    { id: '500k-1m', label: '500K ~ 1tr', min: '500000', max: '1000000' },
    { id: '1m-1.5m', label: '1tr ~ 1tr5', min: '1000000', max: '1500000' },
    { id: '1.5m-2m', label: '1tr5 ~ 2tr', min: '1500000', max: '2000000' },
    { id: '2m-2.5m', label: '2tr ~ 2tr5', min: '2000000', max: '2500000' },
    { id: '2.5m-3m', label: '2tr5 ~ 3tr', min: '2500000', max: '3000000' },
    { id: '3m-3.5m', label: '3tr ~ 4tr', min: '3000000', max: '4000000' },
    { id: '4m-5m', label: '4tr ~ 5tr', min: '4000000', max: '5000000' },
    { id: '5m-7m', label: '5tr ~ 7tr', min: '5000000', max: '7000000' },
    { id: '7m-9m', label: '7tr ~ 9tr', min: '7000000', max: '9000000' },
    { id: 'over10m', label: 'Trên 10 triệu', min: '10000000', max: '' },
  ]

  const sortOptions = [
    { value: 'newest', label: 'Mới Nhất' },
    { value: 'oldest', label: 'Cũ Nhất' },
    { value: 'price-asc', label: 'Giá: Thấp đến Cao' },
    { value: 'price-desc', label: 'Giá: Cao đến Thấp' },
  ] as const

  const handlePriceRangeChange = (rangeId: string): void => {
    const selectedRange = priceRanges.find((range) => range.id === rangeId)

    if (selectedRange) {
      setSelectedPriceRange(rangeId)
      setFilters((prev) => ({
        ...prev,
        price: {
          min: selectedRange.min,
          max: selectedRange.max,
        },
      }))
    }
  }

  const handleSortChange = (value: IFilterOptions['sortBy']): void => {
    const updated = { ...filters, sortBy: value }
    setFilters(updated)
    onFilterChange(updated)
  }

  const applyFilters = () => {
    onFilterChange(filters)
    setIsOpen(false)
  }

  const resetFilters = (): void => {
    const resetState: IFilterOptions = {
      price: {
        min: '',
        max: '',
      },
      sortBy: 'newest',
    }

    setSelectedPriceRange('all')
    setFilters(resetState)
    onFilterChange(resetState)
  }

  const resetSort = (): void => {
    const newFilters: IFilterOptions = {
      ...filters,
      sortBy: 'newest',
    }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  return (
    <div className="mb-6 w-full">
      <div className="flex flex-wrap justify-between items-center gap-3 bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
          type="button"
        >
          <SlidersHorizontal size={16} />
          <span>Bộ Lọc Giá</span>
          <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-500 hidden sm:inline">Sắp xếp:</span>
          <select
            value={filters.sortBy}
            onChange={(e) => handleSortChange(e.target.value as IFilterOptions['sortBy'])}
            className="px-3.5 py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-xl bg-slate-50 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isOpen && (
        <div className="mt-3 p-4 sm:p-5 bg-white rounded-2xl shadow-md border border-slate-200/80 animate-fadeIn motion-reduce:animate-none">
          <div>
            <h3 className="font-semibold text-sm mb-3 text-slate-800">Khoảng Giá</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
              {priceRanges.map((range) => (
                <label
                  key={range.id}
                  className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-medium cursor-pointer border text-center transition-colors ${
                    selectedPriceRange === range.id
                      ? 'bg-primary text-white border-primary shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <input
                    type="radio"
                    name="priceRange"
                    value={range.id}
                    checked={selectedPriceRange === range.id}
                    onChange={() => handlePriceRangeChange(range.id)}
                    className="sr-only"
                  />
                  {range.label}
                </label>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row justify-end gap-2">
            <button
              onClick={resetFilters}
              className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
              type="button"
            >
              Đặt Lại
            </button>
            <button
              onClick={applyFilters}
              className="px-5 py-2 text-sm font-semibold bg-rose-600 text-white rounded-xl hover:bg-rose-700 transition-colors cursor-pointer"
              type="button"
            >
              Áp Dụng
            </button>
          </div>
        </div>
      )}

      {/* Active Filters */}
      {(filters.price.min || filters.price.max || filters.sortBy !== 'newest') && (
        <div className="mt-3 flex flex-wrap gap-2">
          {selectedPriceRange !== 'all' && selectedPriceRange !== '' && (
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold flex items-center gap-1.5">
              Giá: {priceRanges.find((range) => range.id === selectedPriceRange)?.label}
              <button
                onClick={resetFilters}
                className="hover:text-rose-600 cursor-pointer"
                type="button"
                aria-label="Xóa lọc giá"
              >
                <X size={14} />
              </button>
            </span>
          )}

          {filters.sortBy !== 'newest' && (
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold flex items-center gap-1.5">
              Sắp xếp: {sortOptions.find((option) => option.value === filters.sortBy)?.label}
              <button
                onClick={resetSort}
                className="hover:text-rose-600 cursor-pointer"
                type="button"
                aria-label="Xóa sắp xếp"
              >
                <X size={14} />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  )
}

export default CategoryFilter
