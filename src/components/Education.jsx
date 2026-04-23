import { motion } from 'framer-motion'
import { FiBook, FiBriefcase, FiCalendar } from 'react-icons/fi'
import './Education.css'

const educations = [
  {
    degree: 'Bachelor of Science in Computer Science',
    school: 'Polytechnic University of the Philippines',
    period: 'June 2011 - April 2015',
    description: 'Information Technology Project Management track — foundation in software engineering, databases, and systems analysis.',
  },
]

const experiences = [
  {
    role: 'Full Stack Engineer',
    company: 'Mpower Solar',
    period: 'Apr 2024 - Feb 2026',
    location: 'Brooklyn, NY, United States',
  },
  {
    role: 'Full Stack Engineer',
    company: 'DTF Transfers Now',
    period: 'Jan 2022 - Feb 2024',
    location: 'Miami, FL, United States',
  },
  {
    role: 'Full Stack Engineer',
    company: 'Pragtechnologies',
    period: 'Sep 2019 - Dec 2021',
    location: 'Marikina City, Philippines',
  },
  {
    role: 'Junior Web Developer',
    company: 'Syntactics Inc.',
    period: 'Jul 2015 - Aug 2019',
    location: 'Cagayan de Oro, Philippines',
  },
]

function Education() {
  return (
    <section id="education">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">Education & Experience</h2>
          <p className="section-subtitle">Academic background and professional journey</p>
        </motion.div>

        <div className="education-layout">
          {/* Left: Education Timeline */}
          <div className="education-timeline">
            <h3 className="education-section-label">
              <FiBook /> Academic
            </h3>
            <div className="timeline">
              {educations.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.15 }}
                >
                  <div className="timeline-dot" />
                  <div className="timeline-content">
                    <h4 className="timeline-degree">{edu.degree}</h4>
                    <p className="timeline-school">{edu.school}</p>
                    <span className="timeline-period">
                      <FiCalendar /> {edu.period}
                    </span>
                    <p className="timeline-desc">{edu.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Experience */}
          <div className="education-certs">
            <h3 className="education-section-label">
              <FiBriefcase /> Experience
            </h3>
            <div className="certs-list">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.company}
                  className="cert-card"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.15 }}
                >
                  <div className="cert-icon"><FiBriefcase /></div>
                  <div className="cert-info">
                    <h4>{exp.role}</h4>
                    <p>{exp.company} — {exp.location}</p>
                    <span className="cert-year">{exp.period}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
