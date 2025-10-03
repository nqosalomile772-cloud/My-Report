import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import 'bootstrap/dist/css/bootstrap.min.css';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

const Reports = () => {
  const [form, setForm] = useState({
    faculty_name: 'Faculty of Information Communication Technology',
    class_id: '',
    week: '',
    date: '',
    course_id: '',
    actual_students_present: '',
    venue: '',
    scheduled_time: '',
    topic_taught: '',
    learning_outcomes: '',
    recommendations: ''
  });
  const [errors, setErrors] = useState({});
  const [courses, setCourses] = useState([]);
  const [classes, setClasses] = useState([]);
  const [reports, setReports] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editedTopic, setEditedTopic] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [totalStudents, setTotalStudents] = useState(0);
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  // Use refs to track chart instances
  const barChartRef = useRef(null);
  const lineChartRef = useRef(null);

  // Fetch data on component mount
  useEffect(() => {
    axios.get('/api/courses', { headers }).then(res => setCourses(res.data));
    axios.get('/api/classes', { headers }).then(res => setClasses(res.data));
    axios.get('/api/reports', { headers }).then(res => setReports(res.data));
  }, []);

  // Clean up charts on unmount
  useEffect(() => {
    return () => {
      if (barChartRef.current) {
        barChartRef.current.destroy();
      }
      if (lineChartRef.current) {
        lineChartRef.current.destroy();
      }
    };
  }, []);

  // Validation function
  const validateForm = () => {
    const newErrors = {};
    if (!form.faculty_name) newErrors.faculty_name = 'Required';
    if (!form.class_id) newErrors.class_id = 'Required';
    if (!form.week || form.week < 1) newErrors.week = 'Must be a positive number';
    if (!form.date) newErrors.date = 'Required';
    if (!form.course_id) newErrors.course_id = 'Required';
    if (!form.actual_students_present || form.actual_students_present < 0) newErrors.actual_students_present = 'Must be non-negative';
    if (!form.venue) newErrors.venue = 'Required';
    if (!form.scheduled_time) newErrors.scheduled_time = 'Required';
    if (!form.topic_taught) newErrors.topic_taught = 'Required';
    if (!form.learning_outcomes) newErrors.learning_outcomes = 'Required';
    if (!form.recommendations) newErrors.recommendations = 'Required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCourseChange = (e) => {
    const courseId = e.target.value;
    setForm({ ...form, course_id: courseId });
    const selectedCourse = courses.find(c => c.id == courseId);
    if (selectedCourse) setTotalStudents(selectedCourse.total_registered_students);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    try {
      await axios.post('/api/reports', form, { headers });
      alert('Report submitted');
      axios.get('/api/reports', { headers }).then(res => setReports(res.data));
      setForm({
        faculty_name: 'Faculty of Information Communication Technology',
        class_id: '',
        week: '',
        date: '',
        course_id: '',
        actual_students_present: '',
        venue: '',
        scheduled_time: '',
        topic_taught: '',
        learning_outcomes: '',
        recommendations: ''
      });
      setTotalStudents(0);
    } catch (err) {
      alert(err.response?.data?.message || 'Submission failed');
    }
  };

  const handleSearch = async () => {
    try {
      const res = await axios.get(`/api/search/reports?query=${searchQuery}`, { headers });
      setReports(res.data);
    } catch (err) {
      alert('Search failed');
    }
  };

  const handleEdit = (report) => {
    setEditingId(report.id);
    setEditedTopic(report.topic_taught);
  };

  const handleSaveEdit = async (reportId) => {
    try {
      await axios.put(`/api/reports/${reportId}`, { topic_taught: editedTopic }, { headers });
      alert('Report updated');
      setEditingId(null);
      setEditedTopic('');
      const updated = await axios.get('/api/reports', { headers });
      setReports(updated.data);
    } catch (err) {
      alert('Failed to update report');
    }
  };

  const handleDelete = async (reportId) => {
    if (!window.confirm('Are you sure you want to delete this report?')) return;
    try {
      await axios.delete(`/api/reports/${reportId}`, { headers });
      alert('Report deleted');
      setReports(reports.filter((r) => r.id !== reportId));
    } catch (err) {
      alert('Failed to delete report');
    }
  };

  // Prepare chart data
  const getChartData = () => {
    const weeks = [...new Set(reports.map(r => r.week))].sort((a, b) => a - b);
    const reportsPerWeek = weeks.map(week => 
      reports.filter(r => r.week === week).length
    );

    return {
      labels: weeks.map(week => `Week ${week}`),
      datasets: [
        {
          label: 'Reports per Week',
          data: reportsPerWeek,
          backgroundColor: 'rgba(153, 102, 255, 0.6)',
          borderColor: 'rgba(153, 102, 255, 1)',
          borderWidth: 2,
        }
      ],
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      title: {
        display: true,
        text: 'Weekly Reports Overview'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        }
      }
    }
  };

  const chartData = getChartData();

  return (
    <div className="container mt-5">
      <h3>Submit Report</h3>
      {/* Your form code here (unchanged) */}

      {/* Reports list and search */}
      <h3 className="mt-5">My Reports</h3>
      <input
        type="text"
        placeholder="Search reports..."
        className="form-control mb-3"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <button onClick={handleSearch} className="btn btn-secondary mb-3">Search</button>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Week</th>
            <th>Date</th>
            <th>Lecturer</th>
            <th>Topic</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report) => (
            <tr key={report.id}>
              <td>{report.id}</td>
              <td>{report.week}</td>
              <td>{report.date}</td>
              <td>{report.lecturer_name}</td>
              <td>
                {editingId === report.id ? (
                  <input
                    className="form-control"
                    value={editedTopic}
                    onChange={(e) => setEditedTopic(e.target.value)}
                  />
                ) : (
                  report.topic_taught
                )}
              </td>
              <td>
                <a
                  href={`/api/reports/${report.id}/excel`}
                  className="btn btn-sm btn-info"
                  style={{ marginBottom: '5px' }}
                >
                  Download
                </a>
                {editingId === report.id ? (
                  <button
                    onClick={() => handleSaveEdit(report.id)}
                    style={{
                      backgroundColor: '#28a745',
                      color: '#fff',
                      border: 'none',
                      padding: '6px 12px',
                      borderRadius: '4px',
                      fontSize: '14px',
                      marginLeft: '5px',
                      marginTop: '5px'
                    }}
                  >
                    Save
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => handleEdit(report)}
                      style={{
                        backgroundColor: '#007bff',
                        color: '#fff',
                        border: 'none',
                        padding: '6px 12px',
                        borderRadius: '4px',
                        fontSize: '14px',
                        marginLeft: '5px'
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(report.id)}
                      style={{
                        backgroundColor: '#dc3545',
                        color: '#fff',
                        border: 'none',
                        padding: '6px 12px',
                        borderRadius: '4px',
                        fontSize: '14px',
                        marginLeft: '5px'
                      }}
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Charts Section */}
      <div className="mt-5">
        <h4 style={{ textAlign: 'center', marginBottom: '20px' }}>Reports Overview</h4>
        <div className="row">
          {/* Bar Chart */}
          <div className="col-md-6" style={{ padding: '10px', height: '400px' }}>
            <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '15px', height: '100%' }}>
              <Bar 
                data={chartData} 
                options={chartOptions}
                ref={barChartRef}
              />
            </div>
          </div>
          {/* Line Chart */}
          <div className="col-md-6" style={{ padding: '10px', height: '400px' }}>
            <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '15px', height: '100%' }}>
              <Line 
                data={chartData} 
                options={chartOptions}
                ref={lineChartRef}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;