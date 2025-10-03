import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Bar, Line } from 'react-chartjs-2';
import 'bootstrap/dist/css/bootstrap.min.css';

// Make sure to install chart.js and react-chartjs-2 if not already:
// npm install chart.js react-chartjs-2

const Reports = () => {
  const [reports, setReports] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    axios.get('/api/reports', { headers })
      .then(res => setReports(res.data))
      .catch(err => alert('Failed to fetch reports'));
  }, []);

  const handleSearch = async () => {
    try {
      const res = await axios.get(`/api/search/reports?query=${searchQuery}`, { headers });
      setReports(res.data);
    } catch (err) {
      alert('Search failed');
    }
  };

  // Prepare data for charts (example: count of reports per week)
  const weeklyCounts = {};
  reports.forEach(r => {
    weeklyCounts[r.week] = (weeklyCounts[r.week] || 0) + 1;
  });
  const labels = Object.keys(weeklyCounts).sort((a, b) => a - b);
  const dataCounts = labels.map(w => weeklyCounts[w]);

  const chartData = {
    labels: labels,
    datasets: [
      {
        label: 'Reports per Week',
        data: dataCounts,
        backgroundColor: 'rgba(255, 99, 132, 0.6)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
  };

  return (
    <div className="container mt-5">
      <h3>Reports</h3>
      <input
        type="text"
        placeholder="Search reports..."
        className="form-control mb-3"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{ maxWidth: '300px', display: 'inline-block', marginRight: '10px' }}
      />
      <button onClick={handleSearch} className="btn btn-secondary mb-3" style={{ verticalAlign: 'top' }}>Search</button>
      
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Week</th>
            <th>Date</th>
            <th>Lecturer</th>
            <th>Topic</th>
            <th>PRL Feedback</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {reports.map(report => (
            <tr key={report.id}>
              <td>{report.id}</td>
              <td>{report.week}</td>
              <td>{report.date}</td>
              <td>{report.lecturer_name}</td>
              <td>{report.topic_taught}</td>
              <td>{report.prl_feedback || 'None'}</td>
              <td>
                <a href={`/api/reports/${report.id}/excel`} className="btn btn-sm btn-info">Download</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Charts section with inline styles */}
      <div style={{ marginTop: '50px' }}>
        <h4 style={{ textAlign: 'center', marginBottom: '20px' }}>Reports Overview</h4>
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
          {/* Bar Chart */}
          <div style={{ width: '45%', minWidth: '300px', border: '1px solid #ccc', borderRadius: '8px', padding: '10px' }}>
            <Bar data={chartData} options={chartOptions} />
          </div>
          {/* Line Chart */}
          <div style={{ width: '45%', minWidth: '300px', border: '1px solid #ccc', borderRadius: '8px', padding: '10px' }}>
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;