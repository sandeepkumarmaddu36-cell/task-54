// src/components/SalaryDistribution.js
import React from 'react';
import './SalaryDistribution.css';

const SalaryDistribution = ({ employees }) => {
  const salaryRanges = [
    { range: '40-60k', min: 40000, max: 60000, color: '#3b82f6' },
    { range: '60-80k', min: 60000, max: 80000, color: '#10b981' },
    { range: '80-100k', min: 80000, max: 100000, color: '#f59e0b' },
    { range: '100k+', min: 100000, max: Infinity, color: '#ef4444' }
  ];

  const calculateDistribution = () => {
    return salaryRanges.map(range => {
      const count = employees.filter(emp => 
        emp.salary >= range.min && emp.salary < range.max
      ).length;
      const percentage = (count / employees.length) * 100;
      return { ...range, count, percentage };
    });
  };

  const distribution = calculateDistribution();
  const maxCount = Math.max(...distribution.map(d => d.count));

  return (
    <div className="salary-distribution">
      <h2>Salary Distribution</h2>
      
      <div className="distribution-chart">
        {distribution.map((item, index) => (
          <div key={item.range} className="chart-bar">
            <div className="bar-container">
              <div 
                className="bar-fill"
                style={{ 
                  height: `${(item.count / maxCount) * 100}%`,
                  backgroundColor: item.color
                }}
              ></div>
            </div>
            <div className="bar-label">
              <span className="range">{item.range}</span>
              <span className="count">{item.count} employees</span>
              <span className="percentage">{item.percentage.toFixed(1)}%</span>
            </div>
          </div>
        ))}
      </div>

      <div className="salary-stats">
        <div className="salary-stat">
          <span className="stat-label">Highest Salary</span>
          <span className="stat-value">
            ${Math.max(...employees.map(emp => emp.salary)).toLocaleString()}
          </span>
        </div>
        <div className="salary-stat">
          <span className="stat-label">Lowest Salary</span>
          <span className="stat-value">
            ${Math.min(...employees.map(emp => emp.salary)).toLocaleString()}
          </span>
        </div>
        <div className="salary-stat">
          <span className="stat-label">Average Salary</span>
          <span className="stat-value">
            ${Math.round(employees.reduce((sum, emp) => sum + emp.salary, 0) / employees.length).toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SalaryDistribution;