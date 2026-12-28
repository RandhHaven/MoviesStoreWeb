// src/features/catalog/components/CatalogFilters.jsx
import { Input, Select } from '@/components/Input';
import { CONTENT_TYPE_PLURAL_LABELS } from '@/constants/catalog';
import { classNames } from '@/utils/classNames';
import { CATALOG_SEARCH_MAX_LENGTH } from '../utils/catalogFilters';
import './CatalogFilters.css';

const TYPES = [['', 'Todos'], ...Object.entries(CONTENT_TYPE_PLURAL_LABELS)];

export const CatalogFilters = ({
  search = '',
  type = '',
  genreId = '',
  genreOptions = {},
  onSearchChange,
  onTypeChange,
  onGenreChange,
}) => (
  <div className="catalog-filters">
    <Input
      className="catalog-filters-search"
      type="search"
      placeholder="Buscar título"
      aria-label="Buscar título"
      maxLength={CATALOG_SEARCH_MAX_LENGTH}
      value={search}
      onChange={onSearchChange}
    />
    <div className="catalog-filters-types" role="group" aria-label="Filtrar por tipo">
      {TYPES.map(([value, label]) => (
        <button
          key={value}
          type="button"
          className={classNames('catalog-filters-type', value === type && 'catalog-filters-type-active')}
          aria-pressed={value === type}
          onClick={() => onTypeChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
    <Select
      aria-label="Filtrar por género"
      placeholder="Todos los géneros"
      options={genreOptions}
      value={genreId}
      onChange={onGenreChange}
    />
  </div>
);
