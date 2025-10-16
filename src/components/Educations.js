import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';
import '../App.css';

const educationList = [
  {
    title: "BACHELORS OF TECHNOLOGY",
    institution: "Bharath University, Chennai",
    year: "2025",
    description: "Completed B.Tech in Electronics and Communication Engineering with a CGPA of 8.5. Developed strong foundational knowledge in electronics, programming, and problem-solving skills."
  },
  {
    title: "HIGHER SECONDARY EDUCATION",
    institution: "Narayana Junior College, Tirupati",
    year: "2021",
    description: "Scored 935/1000 marks in 12th standard with a strong focus on Physics, Chemistry, and Mathematics. Achieved excellent academic performance and laid the foundation for engineering studies."
  },
  {
    title: "SECONDARY EDUCATION",
    institution: "MJPAPBCWREIS(Boys), Sodum",
    year: "2019",
    description: "Completed 10th standard with a focus on Mathematics and Science. Achieved a GPA of 9.8/10, demonstrating strong academic abilities and a commitment to excellence."
  }
];

export default function Educations() {
  return (
    <motion.section
      id="education"
      className="container education-section text-center my-5 py-5"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="section-title mb-5">Education</h2>
      <div className="row justify-content-center">
        {educationList.map((edu, index) => (
          <motion.div
            key={index}
            className="col-md-5 mb-4"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <div className="education-card p-4 text-start h-100">
              <h5 className="fw-bold d-flex align-items-center">
                <FaGraduationCap className="me-2 text-warning" />
                {edu.title}
              </h5>
              <h6 className="text-light fst-italic">{edu.institution}</h6>
              <p className="mb-1">
                <small className="text-muted fst-italic">{edu.year}</small>
              </p>
              <p className="education-desc mt-2">{edu.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
