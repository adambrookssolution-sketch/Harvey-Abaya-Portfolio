import { FiLinkedin, FiMail } from 'react-icons/fi'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <a href="#home" className="footer-logo">
          {'<Harvey Abaya />'}
        </a>
        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/harvey-abaya-a2bb34394/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FiLinkedin />
          </a>
          <a href="mailto:harveyabaya121@gmail.com" aria-label="Email">
            <FiMail />
          </a>
        </div>
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Harvey Abaya. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
