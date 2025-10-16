import React from 'react';
import { motion } from 'framer-motion';
import '../App.css';

const projectList = [
  {
    title: 'CloudFleet – Vehicle Tracking System',
    duration: 'Aug 2024 – Nov 2024',
    company: 'Academic Project | Bharath University',
    description:
      'Developed a cloud-based vehicle tracking system that monitors and displays real-time vehicle locations using GPS data. Integrated AWS services to host and manage the system securely and efficiently.',
    responsibilities:
      'Configured AWS EC2 instances for hosting, managed S3 storage for data handling, and implemented IAM roles for secure access control.'
  },
  {
    title: 'CI/CD Pipeline Implementation using Jenkins & Docker',
    duration: 'Jan 2025 – Apr 2025',
    company: 'Personal DevOps Practice Project',
    description:
      'Designed and implemented an automated CI/CD pipeline for a sample Java application using Jenkins, Git, Maven, and Docker. Automated build, test, and deployment processes.',
    responsibilities:
      'Integrated Jenkins with GitHub for automated builds, created Docker images for app deployment, and managed Nexus for artifact storage.' 
  },
  {
    title: 'AWS Infrastructure Provisioning using Terraform',
    duration: 'May 2025 – Sep 2025',
    company: 'Hands-on Cloud Project',
    description:
      'Created and managed AWS infrastructure using Terraform (IaC). Automated the provisioning of EC2 instances, S3 buckets, and IAM roles for consistent, reproducible environments.',
    responsibilities:
      'Developed Terraform configuration files, applied modularized templates, and tested resource creation and destruction using AWS CLI.'
  },
  
];
/*  u can add more projects after line 41 or else u want to delete from { to } u need to delete*/
function Projects() {
  return (
    <motion.section
      id="projects"
      className="container-fluid projects-section text-center my-5 py-5"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="section-title mb-5">Projects</h2>
      <div className="row justify-content-center px-3">
        {projectList.map((project, index) => (
          <motion.div
            key={index}
            className="col-sm-12 col-md-6 col-lg-4 mb-4 d-flex"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <div className="project-card p-4 text-start w-100 bg-dark bg-opacity-75 border border-light-subtle rounded-4 shadow-lg">
              <h4 className="project-title text-info mb-2">{project.title}</h4>
              <p className="text-muted mb-1">
                <small>{project.company} • {project.duration}</small>
              </p>
              <p className="project-desc mb-2 text-light">{project.description}</p>
              <p className="project-responsibilities text-white-50">
                <strong>Responsibilities:</strong> {project.responsibilities}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Projects;
