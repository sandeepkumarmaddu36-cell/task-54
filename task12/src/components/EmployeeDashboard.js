// src/components/EmployeeDashboard.js (Updated)
import React, { useState, useEffect } from 'react';
import EmployeeList from './EmployeeList';
import EmployeeStats from './EmployeeStats';
import AddEmployeeForm from './AddEmployeeForm';
import EditEmployeeForm from './EditEmployeeForm';
import EmployeeFilter from './EmployeeFilter';
import EmployeeProfile from './EmployeeProfile';
import DepartmentOverview from './DepartmentOverview';
import RecentActivity from './RecentActivity';
import QuickActions from './QuickActions';
import EmployeePerformance from './EmployeePerformance';
import SalaryDistribution from './SalaryDistribution';
import UpcomingHolidays from './UpcomingHolidays';
import TeamGoals from './TeamGoals';
import { exportToCSV } from '../utils/exportToCSV';
import './EmployeeDashboard.css';

const EmployeeDashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [filters, setFilters] = useState({
    department: 'all',
    status: 'all',
    search: '',
    sortBy: 'name',
    sortOrder: 'asc'
  });

  // Sample initial data
  useEffect(() => {
    const initialEmployees = [
      {
        id: 1,
        name: 'John Doe',
        position: 'Software Engineer',
        department: 'Engineering',
        email: 'john.doe@company.com',
        phone: '+1-555-0101',
        salary: 75000,
        status: 'active',
        joinDate: '2022-01-15',
        avatar: 'JD'
      },
      {
        id: 2,
        name: 'Jane Smith',
        position: 'Product Manager',
        department: 'Product',
        email: 'jane.smith@company.com',
        phone: '+1-555-0102',
        salary: 85000,
        status: 'active',
        joinDate: '2021-03-20',
        avatar: 'JS'
      },
      {
        id: 3,
        name: 'Mike Johnson',
        position: 'UX Designer',
        department: 'Design',
        email: 'mike.johnson@company.com',
        phone: '+1-555-0103',
        salary: 70000,
        status: 'active',
        joinDate: '2023-06-10',
        avatar: 'MJ'
      },
      {
        id: 4,
        name: 'Sarah Wilson',
        position: 'HR Specialist',
        department: 'HR',
        email: 'sarah.wilson@company.com',
        phone: '+1-555-0104',
        salary: 60000,
        status: 'inactive',
        joinDate: '2020-11-05',
        avatar: 'SW'
      },
      {
        id: 5,
        name: 'David Brown',
        position: 'Frontend Developer',
        department: 'Engineering',
        email: 'david.brown@company.com',
        phone: '+1-555-0105',
        salary: 72000,
        status: 'active',
        joinDate: '2023-01-10',
        avatar: 'DB'
      },
      {
        id: 6,
        name: 'Emily Chen',
        position: 'Backend Developer',
        department: 'Engineering',
        email: 'emily.chen@company.com',
        phone: '+1-555-0106',
        salary: 78000,
        status: 'active',
        joinDate: '2022-08-22',
        avatar: 'EC'
      },
      {
        id: 7,
        name: 'Robert Taylor',
        position: 'Sales Manager',
        department: 'Sales',
        email: 'robert.taylor@company.com',
        phone: '+1-555-0107',
        salary: 90000,
        status: 'active',
        joinDate: '2021-11-30',
        avatar: 'RT'
      },
      {
        id: 8,
        name: 'Lisa Anderson',
        position: 'Marketing Specialist',
        department: 'Marketing',
        email: 'lisa.anderson@company.com',
        phone: '+1-555-0108',
        salary: 65000,
        status: 'active',
        joinDate: '2023-03-15',
        avatar: 'LA'
      }
    ];
    setEmployees(initialEmployees);
    setFilteredEmployees(initialEmployees);
  }, []);

  // Filter and sort employees based on criteria
  useEffect(() => {
    let filtered = employees;

    if (filters.department !== 'all') {
      filtered = filtered.filter(emp => emp.department === filters.department);
    }

    if (filters.status !== 'all') {
      filtered = filtered.filter(emp => emp.status === filters.status);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(emp =>
        emp.name.toLowerCase().includes(searchLower) ||
        emp.position.toLowerCase().includes(searchLower) ||
        emp.department.toLowerCase().includes(searchLower)
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue = a[filters.sortBy];
      let bValue = b[filters.sortBy];

      if (filters.sortBy === 'salary') {
        aValue = parseInt(aValue);
        bValue = parseInt(bValue);
      } else if (filters.sortBy === 'joinDate') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      } else {
        aValue = aValue.toString().toLowerCase();
        bValue = bValue.toString().toLowerCase();
      }

      if (filters.sortOrder === 'asc') {
        return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
      } else {
        return aValue < bValue ? 1 : aValue > bValue ? -1 : 0;
      }
    });

    setFilteredEmployees(filtered);
  }, [employees, filters]);

  const addEmployee = (employeeData) => {
    const newEmployee = {
      ...employeeData,
      id: Math.max(...employees.map(emp => emp.id)) + 1,
      avatar: employeeData.name.split(' ').map(n => n[0]).join('').toUpperCase()
    };
    setEmployees([...employees, newEmployee]);
    setShowAddForm(false);
  };

  const updateEmployee = (id, employeeData) => {
    setEmployees(employees.map(emp =>
      emp.id === id ? { ...emp, ...employeeData, avatar: employeeData.name.split(' ').map(n => n[0]).join('').toUpperCase() } : emp
    ));
    setShowEditForm(false);
    setEditingEmployee(null);
  };

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
    setShowEditForm(true);
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  const updateEmployeeStatus = (id, newStatus) => {
    setEmployees(employees.map(emp =>
      emp.id === id ? { ...emp, status: newStatus } : emp
    ));
  };

  const handleEmployeeClick = (employee) => {
    setSelectedEmployee(employee);
  };

  const handleExportCSV = () => {
    exportToCSV(filteredEmployees, 'employees.csv');
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case 'add_employee':
        setShowAddForm(true);
        break;
      case 'export_csv':
        handleExportCSV();
        break;
      case 'generate_report':
        alert('Generating employee report...');
        break;
      case 'schedule_meeting':
        alert('Opening meeting scheduler...');
        break;
      case 'send_announcement':
        alert('Preparing announcement...');
        break;
      default:
        break;
    }
  };

  return (
    <div className="employee-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Employee Dashboard</h1>
          <p>Manage your team efficiently</p>
        </div>
        <div className="header-actions">
          <button
            className="btn-secondary"
            onClick={handleExportCSV}
          >
            Export to CSV
          </button>
          <button
            className="btn-primary"
            onClick={() => setShowAddForm(true)}
          >
            Add New Employee
          </button>
        </div>
      </header>

      <QuickActions onActionClick={handleQuickAction} />

      <EmployeeStats employees={employees} />

      <DepartmentOverview employees={employees} />

      <div className="dashboard-content">
        <div className="content-main">
          <EmployeeFilter
            filters={filters}
            onFilterChange={setFilters}
          />

          <EmployeePerformance employees={employees} />

          <EmployeeList
            employees={filteredEmployees}
            onDeleteEmployee={deleteEmployee}
            onUpdateStatus={updateEmployeeStatus}
            onEmployeeClick={handleEmployeeClick}
            onEditEmployee={handleEditEmployee}
          />
        </div>

        <div className="content-sidebar">
          <RecentActivity
            employees={employees}
            onEmployeeClick={handleEmployeeClick}
          />
          <SalaryDistribution employees={employees} />
          <UpcomingHolidays />
          <TeamGoals />
        </div>
      </div>

      {showAddForm && (
        <AddEmployeeForm
          onAddEmployee={addEmployee}
          onClose={() => setShowAddForm(false)}
        />
      )}

      {showEditForm && editingEmployee && (
        <EditEmployeeForm
          employee={editingEmployee}
          onUpdateEmployee={updateEmployee}
          onClose={() => {
            setShowEditForm(false);
            setEditingEmployee(null);
          }}
        />
      )}

      {selectedEmployee && (
        <EmployeeProfile
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
        />
      )}
    </div>
  );
};

export default EmployeeDashboard;
