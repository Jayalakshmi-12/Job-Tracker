const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'];

function Filters({ search, status, onSearchChange, onStatusChange }) {
  return (
    <div className="toolbar">
      <label className="search-field">
        <span className="search-icon" aria-hidden="true">
          ⌕
        </span>
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search company or role..."
          aria-label="Search company or role"
        />
      </label>
      <label className="filter-field">
        <span className="sr-only">Filter by status</span>
        <select
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
        >
          <option value="">All statuses</option>
          {STATUSES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

export default Filters;
