'use client'

import { useState } from 'react'
import { ChevronDown, Filter, X } from 'lucide-react'
import React from 'react'
import { IFilterOptions } from '@/types';

interface CategoryFilterProps {
  onFilterChange: (filters: IFilterOptions) => void;
}

interface PriceRange {
  id: string;
  label: string;
  min: string;
  max: string;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ onFilterChange }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [filters, setFilters] = useState<IFilterOptions>({
    price: {
      min: '',
      max: ''
    },
    sortBy: 'newest'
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
    { id: '3m-3.5m', label: '3tr ~ 3tr5', min: '3000000', max: '3500000' },
    { id: '4m-5m', label: '4tr ~ 5tr', min: '4000000', max: '5000000' },
    { id: '5m-7m', label: '5tr ~ 7tr', min: '5000000', max: '7000000' },
    { id: '7m-9m', label: '7tr ~ 9tr', min: '7000000', max: '9000000' },
    { id: 'over10m', label: 'Trên 10 triệu', min: '10000000', max: '' }
  ]

  const sortOptions = [
    { value: 'newest', label: 'Mới Nhất' },
    { value: 'oldest', label: 'Cũ Nhất' },
    { value: 'price-asc', label: 'Giá: Thấp đến Cao' },
    { value: 'price-desc', label: 'Giá: Cao đến Thấp' }
  ] as const

  const handlePriceRangeChange = (rangeId: string): void => {
    const selectedRange = priceRanges.find(range => range.id === rangeId)

    if (selectedRange) {
      setSelectedPriceRange(rangeId)
      setFilters(prev => ({
        ...prev,
        price: {
          min: selectedRange.min,
          max: selectedRange.max
        }
      }))
    }
  }

  const handleSortChange = (value: IFilterOptions['sortBy']): void => {
    setFilters(prev => ({ ...prev, sortBy: value }))
    // Auto-apply sort change
    onFilterChange({ ...filters, sortBy: value })
  }

  const applyFilters = () => {
    onFilterChange(filters)
    setIsOpen(false)
  }

  const resetFilters = (): void => {
    const resetState: IFilterOptions = {
      price: {
        min: '',
        max: ''
      },
      sortBy: 'newest'
    }

    setSelectedPriceRange('all')
    setFilters(resetState)
    onFilterChange(resetState)
  }

  const resetSort = (): void => {
    const newFilters: IFilterOptions = {
      ...filters,
      sortBy: 'newest'
    }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  return (
    <div className="mb-6 w-full">
      <div className="flex justify-between items-start md:items-center gap-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          type="button"
        >
          <Filter size={18} />
          <span>Bộ Lọc</span>
          <ChevronDown size={18} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <select
          value={filters.sortBy}
          onChange={(e) => handleSortChange(e.target.value as IFilterOptions['sortBy'])}
          className="px-4 py-2 border border-gray-300 rounded-md bg-white"
        >
          {sortOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {isOpen && (
        <div className="mt-4 p-4 bg-white rounded-lg shadow-md border border-gray-100">
          <div>
            <h3 className="font-medium mb-3 text-gray-800">Khoảng Giá</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
              {priceRanges.map(range => (
                <label
                  key={range.id}
                  className={`
                    px-3 py-2 rounded-md text-sm cursor-pointer border transition-all
                    ${selectedPriceRange === range.id
                      ? 'bg-blue-100 border-blue-500 text-blue-700'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'}
                  `}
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

          <div className="mt-4 flex flex-col sm:flex-row justify-end gap-2">
            <button
              onClick={applyFilters}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              type="button"
            >
              Áp Dụng
            </button>
            <button
              onClick={resetFilters}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
              type="button"
            >
              Đặt Lại
            </button>
          </div>
        </div>
      )}

      {/* Active Filters */}
      {(filters.price.min || filters.price.max || filters.sortBy !== 'newest') && (
        <div className="mt-4 flex flex-wrap gap-2">
          {selectedPriceRange !== 'all' && selectedPriceRange !== '' && (
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-sm flex items-center">
              Giá: {priceRanges.find(range => range.id === selectedPriceRange)?.label}
              <button
                onClick={resetFilters}
                className="ml-1 text-blue-600 hover:text-blue-800"
                type="button"
              >
                <X size={14} />
              </button>
            </span>
          )}

          {filters.sortBy !== 'newest' && (
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-sm flex items-center">
              Sắp xếp: {sortOptions.find(option => option.value === filters.sortBy)?.label}
              <button
                onClick={resetSort}
                className="ml-1 text-blue-600 hover:text-blue-800"
                type="button"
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