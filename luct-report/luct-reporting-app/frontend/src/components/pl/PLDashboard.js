import React, { useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Classes from './Classes';
import Courses from './Courses';
import Monitoring from './Monitoring';
import Rating from './Rating';
import Reports from './Reports';

const PLDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#f4f6f9',
      }}
    >
      {/* Sidebar */}
      <nav
        className={`bg-dark text-white p-3 ${sidebarOpen ? 'w-25' : 'w-15'} transition-all`}
        style={{
          minHeight: '100vh',
          width: sidebarOpen ? '250px' : '200px',
          transition: 'width 0.3s ease-in-out',
          backgroundColor: '#007bff',
          boxShadow: '2px 0 5px rgba(0, 0, 0, 0.1)',
          overflowY: 'auto',
        }}
      >
        <button
          className="btn btn-light mb-3"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{
            backgroundColor: '#ffffff',
            color: '#007bff',
            border: 'none',
            padding: '8px 15px',
            borderRadius: '5px',
            width: '100%',
            fontSize: '16px',
            fontWeight: '500',
            transition: 'background-color 0.2s',
            cursor: 'pointer',
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = '#e9ecef')}
          onMouseOut={(e) => (e.target.style.backgroundColor = '#ffffff')}
        >
          {sidebarOpen ? '<< Collapse' : '>> Expand'}
        </button>
        <ul
          style={{
            listStyle: 'none',
            padding: 0,
            margin: 0,
          }}
        >
          <li
            style={{
              marginBottom: '15px',
            }}
          >
            <Link
              to="/pl/dashboard/classes"
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                fontSize: '16px',
                padding: '10px 15px',
                display: 'block',
                borderRadius: '5px',
                transition: 'background-color 0.2s',
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)')}
              onMouseOut={(e) => (e.target.style.backgroundColor = 'transparent')}
            >
              Classes
            </Link>
          </li>
          <li
            style={{
              marginBottom: '15px',
            }}
          >
            <Link
              to="/pl/dashboard/courses"
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                fontSize: '16px',
                padding: '10px 15px',
                display: 'block',
                borderRadius: '5px',
                transition: 'background-color 0.2s',
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)')}
              onMouseOut={(e) => (e.target.style.backgroundColor = 'transparent')}
            >
              Courses
            </Link>
          </li>
          <li
            style={{
              marginBottom: '15px',
            }}
          >
            <Link
              to="/pl/dashboard/monitoring"
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                fontSize: '16px',
                padding: '10px 15px',
                display: 'block',
                borderRadius: '5px',
                transition: 'background-color 0.2s',
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)')}
              onMouseOut={(e) => (e.target.style.backgroundColor = 'transparent')}
            >
              Monitoring
            </Link>
          </li>
          <li
            style={{
              marginBottom: '15px',
            }}
          >
            <Link
              to="/pl/dashboard/rating"
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                fontSize: '16px',
                padding: '10px 15px',
                display: 'block',
                borderRadius: '5px',
                transition: 'background-color 0.2s',
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)')}
              onMouseOut={(e) => (e.target.style.backgroundColor = 'transparent')}
            >
              Rating
            </Link>
          </li>
          <li>
            <Link
              to="/pl/dashboard/reports"
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                fontSize: '16px',
                padding: '10px 15px',
                display: 'block',
                borderRadius: '5px',
                transition: 'background-color 0.2s',
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)')}
              onMouseOut={(e) => (e.target.style.backgroundColor = 'transparent')}
            >
              Reports
            </Link>
          </li>
        </ul>
      </nav>

      {/* Main Content */}
      <main
        className="flex-grow-1 p-4 bg-light"
        style={{
          padding: 0,
          backgroundColor: '#ffffff',
          minHeight: '100vh',
          marginLeft: sidebarOpen ? '250px' : '200px',
          transition: 'margin-left 0.3s ease-in-out',
          borderLeft: '1px solid #dee2e6',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div
          style={{
            backgroundColor: '#007bff',
            color: '#ffffff',
            padding: '20px 30px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: '24px',
              fontWeight: '600',
            }}
          >
            Principal Lecturer Dashboard
          </h2>
          <div
            style={{
              display: 'flex',
              gap: '10px',
            }}
          >
            <button
              style={{
                backgroundColor: '#ffffff',
                color: '#007bff',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '5px',
                fontWeight: '600',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'background-color 0.2s',
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = '#e9ecef')}
              onMouseOut={(e) => (e.target.style.backgroundColor = '#ffffff')}
            >
              Home
            </button>
            <button
              style={{
                backgroundColor: '#ffffff',
                color: '#007bff',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '5px',
                fontWeight: '600',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'background-color 0.2s',
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = '#e9ecef')}
              onMouseOut={(e) => (e.target.style.backgroundColor = '#ffffff')}
            >
              Add
            </button>
          </div>
        </div>

        <div
          style={{
            padding: '30px',
            flexGrow: 1,
            backgroundColor: '#f8f9fa',
          }}
        >
          <Routes>
            <Route path="classes" element={<Classes />} />
            <Route path="courses" element={<Courses />} />
            <Route path="monitoring" element={<Monitoring />} />
            <Route path="rating" element={<Rating />} />
            <Route path="reports" element={<Reports />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default PLDashboard;