// src/components/DepartmentOverview.js
import React from 'react';
import './DepartmentOverview.css';

const DepartmentOverview = ({ employees }) => {
  const departmentStats = employees.reduce((acc, employee) => {
    const dept = employee.department;
    if (!acc[dept]) {
      acc[dept] = {
        count: 0,
        totalSalary: 0,
        activeCount: 0
      };
    }
    acc[dept].count++;
    acc[dept].totalSalary += employee.salary;
    if (employee.status === 'active') {
      acc[dept].activeCount++;
    }
    return acc;
  }, {});

  const departments = Object.entries(departmentStats).map(([name, stats]) => ({
    name,
    ...stats,
    avgSalary: Math.round(stats.totalSalary / stats.count)
  }));

  const getDepartmentColor = (index) => {
    const colors = [
      '#3b82f6', '#ef4444', '#10b981', '#f59e0b', 
      '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="department-overview">
      <h2>Department Overview</h2>
      <div className="departments-grid">
        {departments.map((dept, index) => (
          <div key={dept.name} className="department-card">
            <div 
              className="department-header"
              style={{ borderLeftColor: getDepartmentColor(index) }}
            >
              <h3>{dept.name}</h3>
              <span className="employee-count">{dept.count} employees</span>
            </div>
            
            <div className="department-stats">
              <div className="stat">
                <span className="stat-label">Active</span>
                <span className="stat-value">{dept.activeCount}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Avg Salary</span>
                <span className="stat-value">${dept.avgSalary.toLocaleString()}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Total Salary</span>
                <span className="stat-value">${dept.totalSalary.toLocaleString()}</span>
              </div>
            </div>

            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ 
                  width: `${(dept.activeCount / dept.count) * 100}%`,
                  backgroundColor: getDepartmentColor(index)
                }}
              ></div>
            </div>
            <div className="progress-label">
              {Math.round((dept.activeCount / dept.count) * 100)}% Active
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DepartmentOverview;