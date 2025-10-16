import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';
import '../App.css';

const experiences = [
  {
    role: 'Intern – CloudFleet Vehicle Tracking System',
    company: 'Bharath University Internship Project',
    duration: 'Aug 2024 – Nov 2024',
    description:
      'Worked on a cloud-based vehicle tracking system, gaining hands-on experience with AWS services, containerization (Docker), and basic DevOps practices including CI/CD pipelines.'
  }
];

export default function Experience() {
  return (
    <motion.section
      id="experience"
      className="experience-section section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="container text-center">
        <h2 className="section-title mb-5">💼 Experience</h2>
        <div className="row justify-content-center">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="col-md-5 mb-4"
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 180 }}
            >
              <div className="experience-card p-4 h-100 text-start bg-dark bg-opacity-75 border border-light-subtle rounded-4 shadow-lg">
                <div className="icon-wrapper mb-3">
                  <FaBriefcase className="experience-icon text-info" />
                </div>
                <h5 className="experience-role text-info">{exp.role}</h5>
                <h6 className="experience-company text-muted">{exp.company}</h6>
                <p className="experience-duration text-white-50">{exp.duration}</p>
                <p className="experience-desc text-light">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
