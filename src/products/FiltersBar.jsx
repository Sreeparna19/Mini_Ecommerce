import { Button } from '../components/Button.jsx'
import './filters.css'

export function FiltersBar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
  sort,
  onSortChange,
  onClearAll,
}) {
  return (
    <div className="filtersBar">
      <div className="filtersGroup">
        <label className="field">
          <div className="fieldLabel">Search</div>
          <input
            className="input"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name..."
            inputMode="search"
          />
        </label>

        <label className="field">
          <div className="fieldLabel">Category</div>
          <select className="select" value={category} onChange={(e) => onCategoryChange(e.target.value)}>
            <option value="all">All</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <div className="fieldLabel">Sort by price</div>
          <select className="select" value={sort} onChange={(e) => onSortChange(e.target.value)}>
            <option value="none">None</option>
            <option value="low">Low → High</option>
            <option value="high">High → Low</option>
          </select>
        </label>
      </div>

      <div className="filtersActions">
        <Button variant="ghost" type="button" onClick={onClearAll}>
          Clear all
        </Button>
      </div>
    </div>
  )
}


