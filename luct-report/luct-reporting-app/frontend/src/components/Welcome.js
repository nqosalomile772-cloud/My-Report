import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Welcome = () => {
  return (
    <div className="d-flex flex-column min-vh-100">

      {/* Header with Logo and Navigation */}
      <header className="bg-primary text-white py-2">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-3">
              <img 
                src="/images/log2.jpg" // Replace with actual LUCT logo path
                alt="LUCT Logo" 
                className="img-fluid" 
                style={{ height: '50px' }}
              />
            </div>
            <div className="col-md-6">
              <h4 className="mb-0">LUCT Reporting System</h4>
            </div>
            <div className="col-md-3 text-end">
              <nav>
                <Link to="/about" className="text-white me-3">About</Link>
                <Link to="/contact" className="text-white">Contact</Link>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* Main Banner - Changed to dark background with contrasting text for clarity */}
      <section className="bg-warning py-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold text-dark mb-4">Welcome to LUCT Reporting System</h1>
          <p className="lead text-dark mb-2">Faculty of Information Communication Technology</p>
          <p className="lead text-dark">BSc Software Engineering with Multimedia, Semester 1</p>
        </div>
      </section>

      {/* Subsections Grid - Dark background, white text */}
      <section className="py-5 bg-dark">
        <div className="container">
          <div className="row text-center">
            {/* Section 1: Join the LUCT Team */}
            <div className="col-md-3 mb-4">
              <div className="card h-100 border-0 shadow-sm bg-light text-dark">
                <img 
                  src="/images/tim.jpg" // Replace with actual image
                  className="card-img-top" 
                  alt="Join Team" 
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">Join the LUCT Team</h5>
                  <p className="card-text flex-grow-1">
                    Become part of our faculty and contribute to innovative teaching.
                  </p>
                  <Link to="/register" className="btn btn-primary mt-3">Join Now</Link>
                </div>
              </div>
            </div>

            {/* Section 2: Submit Lecture Reports */}
            <div className="col-md-3 mb-4">
              <div className="card h-100 border-0 shadow-sm bg-light text-dark">
                <img 
                  src="/images/reps.webp" // Replace with actual image
                  className="card-img-top" 
                  alt="Submit Reports" 
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">Submit Lecture Reports</h5>
                  <p className="card-text flex-grow-1">
                    Track attendance, topics, and outcomes for your classes.
                  </p>
                  <Link to="/lecturer/reports" className="btn btn-primary mt-3">Start Reporting</Link>
                </div>
              </div>
            </div>

            {/* Section 3: Monitor Progress */}
            <div className="col-md-3 mb-4">
              <div className="card h-100 border-0 shadow-sm bg-light text-dark">
                <img 
                  src="/images/mon.webp" // Replace with actual image
                  className="card-img-top" 
                  alt="Monitor Progress" 
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">Monitor Progress</h5>
                  <p className="card-text flex-grow-1">
                    View real-time monitoring and feedback for all courses.
                  </p>
                  <Link to="/prl/monitoring" className="btn btn-primary mt-3">View Dashboard</Link>
                </div>
              </div>
            </div>

            {/* Section 4: Use Rating System */}
            <div className="col-md-3 mb-4">
              <div className="card h-100 border-0 shadow-sm bg-light text-dark">
                <img 
                  src="/images/rate.jpg" // Replace with actual image
                  className="card-img-top" 
                  alt="Use Rating System" 
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">Use Rating System</h5>
                  <p className="card-text flex-grow-1">
                    Rate lectures and provide feedback to improve teaching quality.
                  </p>
                  <Link to="/student/rating" className="btn btn-primary mt-3">Rate Now</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Login/Register Buttons - Centered at bottom with carousel */}
      <section className="py-4 bg-light text-center border-top mt-auto">
        {/* Carousel for rotating images */}
        <div id="carouselExampleIndicators" className="carousel slide mb-4" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src="/images/slide1.jpg" className="d-block w-100" alt="Slide 1" style={{ maxHeight: '200px', objectFit: 'cover' }} />
            </div>
            <div className="carousel-item">
              <img src="/images/slide2.jpg" className="d-block w-100" alt="Slide 2" style={{ maxHeight: '200px', objectFit: 'cover' }} />
            </div>
            <div className="carousel-item">
              <img src="/images/slide3.jpg" className="d-block w-100" alt="Slide 3" style={{ maxHeight: '200px', objectFit: 'cover' }} />
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>

        {/* Buttons */}
        <div className="container">
          <Link to="/login" className="btn btn-success btn-lg me-3">Login</Link>
          <Link to="/register" className="btn btn-outline-success btn-lg">Register</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-3 mt-auto">
        <div className="container text-center">
          <p className="mb-0">&copy; 2025 LUCT Reporting System. All rights reserved.</p>
          <p className="mb-0">
            <Link to="/privacy" className="text-white me-3">Privacy Policy</Link>
            <Link to="/terms" className="text-white">Terms of Service</Link>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Welcome;
