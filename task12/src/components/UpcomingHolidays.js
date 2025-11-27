// src/components/UpcomingHolidays.js
import React from 'react';
import './UpcomingHolidays.css';

const UpcomingHolidays = () => {
  const holidays = [
    {
      id: 1,
      name: 'New Year\'s Day',
      date: '2024-01-01',
      type: 'public',
      daysUntil: 15
    },
    {
      id: 2,
      name: 'Martin Luther King Jr. Day',
      date: '2024-01-15',
      type: 'public',
      daysUntil: 29
    },
    {
      id: 3,
      name: 'Valentine\'s Day',
      date: '2024-02-14',
      type: 'observance',
      daysUntil: 59
    },
    {
      id: 4,
      name: 'President\'s Day',
      date: '2024-02-19',
      type: 'public',
      daysUntil: 64
    },
    {
      id: 5,
      name: 'Company Foundation Day',
      date: '2024-03-01',
      type: 'company',
      daysUntil: 74
    }
  ];

  const getHolidayIcon = (type) => {
    const icons = {
      public: '🎉',
      company: '🏢',
      observance: '❤️'
    };
    return icons[type] || '📅';
  };

  const getTypeColor = (type) => {
    const colors = {
      public: '#3b82f6',
      company: '#8b5cf6',
      observance: '#ec4899'
    };
    return colors[type] || '#6b7280';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="upcoming-holidays">
      <div className="holidays-header">
        <h2>Upcoming Holidays</h2>
        <span className="holidays-count">{holidays.length} events</span>
      </div>

      <div className="holidays-list">
        {holidays.map(holiday => (
          <div key={holiday.id} className="holiday-item">
            <div className="holiday-icon">
              {getHolidayIcon(holiday.type)}
            </div>
            
            <div className="holiday-info">
              <h4>{holiday.name}</h4>
              <div className="holiday-meta">
                <span className="holiday-date">{formatDate(holiday.date)}</span>
                <span 
                  className="holiday-type"
                  style={{ color: getTypeColor(holiday.type) }}
                >
                  {holiday.type}
                </span>
              </div>
            </div>

            <div className="holiday-countdown">
              <div className="countdown-days">{holiday.daysUntil}</div>
              <div className="countdown-label">days</div>
            </div>
          </div>
        ))}
      </div>

      <div className="holidays-footer">
        <button className="view-calendar-btn">
          View Full Calendar
        </button>
      </div>
    </div>
  );
};

export default UpcomingHolidays;