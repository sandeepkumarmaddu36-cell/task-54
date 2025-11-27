// src/components/EmployeeStats.js
import React from 'react';
import './EmployeeStats.css';

const EmployeeStats = ({ employees }) => {
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(emp => emp.status === 'active').length;
  const departments = [...new Set(employees.map(emp => emp.department))];
  
  const avgSalary = employees.length > 0 
    ? Math.round(employees.reduce((sum, emp) => sum + emp.salary, 0) / employees.length)
    : 0;

  const stats = [
    { label: 'Total Employees', value: totalEmployees, color: '#3b82f6' },
    { label: 'Active Employees', value: activeEmployees, color: '#10b981' },
    { label: 'Departments', value: departments.length, color: '#8b5cf6' },
    { label: 'Avg Salary', value: `$${avgSalary.toLocaleString()}`, color: '#f59e0b' }
  ];

  return (
    <div className="employee-stats">
      {stats.map((stat, index) => (
        <div key={index} className="stat-card">
          <div 
            className="stat-icon"
            style={{ backgroundColor: `${stat.color}20`, color: stat.color }}
          >
            {stat.value}
          </div>
          <div className="stat-info">
            <h3>{stat.label}</h3>
            <span className="stat-value">{stat.value}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EmployeeStats;