// src/components/EmployeeList.js
import React, { useState } from 'react';
import './EmployeeList.css';

const EmployeeList = ({ employees, onDeleteEmployee, onUpdateStatus, onEmployeeClick, onEditEmployee }) => {
  const [selectedEmployees, setSelectedEmployees] = useState([]);

  const handleStatusChange = (id, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    onUpdateStatus(id, newStatus);
  };

  const handleSelectEmployee = (id) => {
    setSelectedEmployees(prev =>
      prev.includes(id)
        ? prev.filter(empId => empId !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedEmployees.length === employees.length) {
      setSelectedEmployees([]);
    } else {
      setSelectedEmployees(employees.map(emp => emp.id));
    }
  };

  const handleBulkStatusChange = (newStatus) => {
    selectedEmployees.forEach(id => onUpdateStatus(id, newStatus));
    setSelectedEmployees([]);
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${selectedEmployees.length} employees?`)) {
      selectedEmployees.forEach(id => onDeleteEmployee(id));
      setSelectedEmployees([]);
    }
  };

  if (employees.length === 0) {
    return (
      <div className="no-employees">
        <p>No employees found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="employee-list">
      <div className="list-header">
        <h2>Employee List</h2>
        <span className="count-badge">{employees.length} employees</span>
      </div>

      {selectedEmployees.length > 0 && (
        <div className="bulk-actions">
          <span>{selectedEmployees.length} selected</span>
          <button
            className="bulk-btn activate"
            onClick={() => handleBulkStatusChange('active')}
          >
            Activate Selected
          </button>
          <button
            className="bulk-btn deactivate"
            onClick={() => handleBulkStatusChange('inactive')}
          >
            Deactivate Selected
          </button>
          <button
            className="bulk-btn delete"
            onClick={handleBulkDelete}
          >
            Delete Selected
          </button>
        </div>
      )}

      <div className="employee-table">
        <div className="table-header">
          <div className="checkbox-cell">
            <input
              type="checkbox"
              checked={selectedEmployees.length === employees.length && employees.length > 0}
              onChange={handleSelectAll}
            />
          </div>
          <div>Employee</div>
          <div>Position</div>
          <div>Department</div>
          <div>Salary</div>
          <div>Status</div>
          <div>Actions</div>
        </div>

        <div className="table-body">
          {employees.map(employee => (
            <div key={employee.id} className="table-row">
              <div className="checkbox-cell">
                <input
                  type="checkbox"
                  checked={selectedEmployees.includes(employee.id)}
                  onChange={() => handleSelectEmployee(employee.id)}
                />
              </div>
              <div className="employee-info">
                <div
                  className="employee-avatar"
                  style={{
                    backgroundColor: `hsl(${employee.id * 137.5 % 360}, 70%, 50%)`
                  }}
                >
                  {employee.avatar}
                </div>
                <div className="employee-details">
                  <div className="employee-name">{employee.name}</div>
                  <div className="employee-contact">
                    {employee.email} • {employee.phone}
                  </div>
                </div>
              </div>

              <div className="employee-position">{employee.position}</div>

              <div className="employee-department">
                <span className="department-tag">{employee.department}</span>
              </div>

              <div className="employee-salary">
                ${employee.salary.toLocaleString()}
              </div>

              <div className="employee-status">
                <span className={`status-badge ${employee.status}`}>
                  {employee.status}
                </span>
              </div>

              <div className="employee-actions">
                <button
                  className={`status-btn ${employee.status}`}
                  onClick={() => handleStatusChange(employee.id, employee.status)}
                >
                  {employee.status === 'active' ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  className="edit-btn"
                  onClick={() => onEditEmployee(employee)}
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => onDeleteEmployee(employee.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmployeeList;
