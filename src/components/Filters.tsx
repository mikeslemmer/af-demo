import './Filters.css'

interface FiltersProps {
  onFilterChange?: (key: string, value: string | number | null) => void
}

export function Filters(_props: FiltersProps) {
  return (
    <div className="filters">
      <div className="filters-row">
        <div className="filter-group">
          <label className="filter-label">I want to learn</label>
          <select className="filter-select" defaultValue="french">
            <option value="french">French</option>
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label">Price per lesson</label>
          <select className="filter-select" defaultValue="">
            <option value="">$3 – $40+</option>
            <option value="0-15">$3 – $15</option>
            <option value="15-25">$15 – $25</option>
            <option value="25-40">$25 – $40</option>
            <option value="40+">$40+</option>
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label">Country of birth</label>
          <select className="filter-select" defaultValue="">
            <option value="">Any country</option>
            <option value="fr">France</option>
            <option value="ca">Canada</option>
            <option value="ma">Morocco</option>
            <option value="dz">Algeria</option>
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label">I'm available</label>
          <select className="filter-select" defaultValue="">
            <option value="">Any time</option>
            <option value="morning">Morning</option>
            <option value="afternoon">Afternoon</option>
            <option value="evening">Evening</option>
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label">Specialties</label>
          <select className="filter-select" defaultValue="">
            <option value="">All</option>
            <option value="business">Business</option>
            <option value="exam">Exam prep</option>
            <option value="conversation">Conversation</option>
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label">Sort by</label>
          <select className="filter-select" defaultValue="top">
            <option value="top">Our top picks</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="rating">Rating</option>
            <option value="reviews">Most reviews</option>
          </select>
        </div>
      </div>
    </div>
  )
}
