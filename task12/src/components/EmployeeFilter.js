// src/components/EmployeeFilter.js
import React from 'react';
import './EmployeeFilter.css';

const EmployeeFilter = ({ filters, onFilterChange }) => {
  const departments = ['All', 'Engineering', 'Product', 'Design', 'HR', 'Marketing', 'Sales', 'Finance', 'IT'];
  const sortOptions = [
    { value: 'name', label: 'Name' },
    { value: 'position', label: 'Position' },
    { value: 'department', label: 'Department' },
    { value: 'salary', label: 'Salary' },
    { value: 'joinDate', label: 'Join Date' }
  ];

  const handleFilterChange = (filterType, value) => {
    onFilterChange({
      ...filters,
      [filterType]: value
    });
  };

  return (
    <div className="employee-filter">
      <div className="filter-group">
        <label>Search:</label>
        <input
          type="text"
          placeholder="Search employees..."
          value={filters.search}
          onChange={(e) => handleFilterChange('search', e.target.value)}
          className="search-input"
        />
      </div>

      <div className="filter-group">
        <label>Department:</label>
        <select
          value={filters.department}
          onChange={(e) => handleFilterChange('department', e.target.value)}
        >
          {departments.map(dept => (
            <option key={dept} value={dept.toLowerCase()}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Status:</label>
        <select
          value={filters.status}
          onChange={(e) => handleFilterChange('status', e.target.value)}
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Sort by:</label>
        <select
          value={filters.sortBy}
          onChange={(e) => handleFilterChange('sortBy', e.target.value)}
        >
          {sortOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Order:</label>
        <select
          value={filters.sortOrder}
          onChange={(e) => handleFilterChange('sortOrder', e.target.value)}
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      <button
        className="clear-filters"
        onClick={() => onFilterChange({
          department: 'all',
          status: 'all',
          search: '',
          sortBy: 'name',
          sortOrder: 'asc'
        })}
      >
        Clear Filters
      </button>
    </div>
  );
};

export default EmployeeFilter;
