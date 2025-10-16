import React from 'react';
import { motion } from 'framer-motion';
import '../App.css';

function Summary() {
  return (
    <motion.section
      id="summary"
      className="container summary-section text-center my-5 py-5"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="section-title mb-4">Summary</h2>
      <p className="summary-text lead">
        Aspiring DevOps Engineer with hands-on experience in cloud computing, containerization, and CI/CD pipelines. 
        Proficient in tools like Git, Jenkins, Docker, Kubernetes, Ansible, Terraform, Prometheus, and Grafana. 
        Passionate about building efficient, secure, and scalable software solutions, continuously learning and exploring 
        modern technologies to deliver value in dynamic work environments.
      </p>
    </motion.section>
  );
}

export default Summary;
