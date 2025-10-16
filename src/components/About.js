import React from 'react';
import '../App.css';
import profileImg from '../assets/Mohan.jpg'; // Make sure your image is here

function About() {
  return (
    <section id="about" className="about-section py-5">
      <div className="container">
        <h2 className="text-center mb-5 fw-bold text-primary">About Me</h2>

        <div className="row align-items-center">
          {/* Profile Image */}
          <div className="col-md-4 text-center mb-4 mb-md-0">
            <img
              src={profileImg}
              alt="Dasari Mohan Kumar"
              className="rounded-circle shadow"
              style={{ width: '200px', height: '200px', objectFit: 'cover' }}
            />
          </div>

          {/* About Text */}
          <div className="col-md-8">
            <div className="card shadow p-4 border-0 bg-white bg-opacity-75">
              <h4 className="text-dark mb-3">Dasari Mohan Kumar</h4>
              <p className="text-muted">
                I am an aspiring DevOps Engineer with a strong foundation in development and operations. 
                I completed my B.Tech in Electronics and Communication Engineering from Bharath University, Chennai, with a CGPA of 8.5. 
                My passion for technology led me to explore the dynamic world of DevOps and cloud computing.
              </p>
              <p className="text-muted">
                During my internship, I worked on the <strong>CloudFleet Vehicle Tracking System</strong>, 
                gaining hands-on experience with <strong>AWS services, Docker, and CI/CD pipelines</strong>. 
                I am proficient with tools like <strong>Git, Jenkins, Kubernetes, Ansible, Terraform, Prometheus, Grafana</strong> and 
                have strong foundations in programming with <strong>Python, Shell scripting, HTML, CSS, and JavaScript</strong>.
              </p>
              <p className="text-muted mb-0">
                My goal is to build efficient, secure, and maintainable software solutions. 
                I continuously learn, explore new technologies, and aim to contribute effectively to any team I join.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

