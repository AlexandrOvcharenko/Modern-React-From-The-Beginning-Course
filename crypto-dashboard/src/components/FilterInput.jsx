const FilterInput = ({ value, onFilterChange }) => {
  return (
    <div className="filter">
      <input
        type="text"
        value={value}
        onChange={(e) => onFilterChange(e.target.value)}
        placeholder="Search coins..."
      />
    </div>
  );
};

export default FilterInput;
