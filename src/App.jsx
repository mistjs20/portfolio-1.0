import React from 'react'
import './App.css'

// Custom, hand-crafted SVG brand icons for pixel-perfect presentation
const GitHubIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
)

const XIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="currentColor"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
  </svg>
)

const SketchfabIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
    <line x1="12" y1="22.08" x2="12" y2="12"></line>
  </svg>
)

const ArtstationIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="currentColor"
  >
    <path d="M12 2L1.5 20h21L12 2zm-1.8 14.8l2.9-5.1 2.9 5.1H10.2z" />
  </svg>
)

const InstagramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
)

const LinkedInIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
)

const ArrowIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="2.5"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="7" y1="17" x2="17" y2="7"></line>
    <polyline points="7 7 17 7 17 17"></polyline>
  </svg>
)

function App() {
  const socials = [
    {
      name: 'GitHub',
      handle: '0nlyjs',
      url: 'https://github.com/0nlyjs',
      label: 'Development & Code',
      icon: <GitHubIcon />,
      class: 'github-card'
    },
    {
      name: 'X',
      handle: 'mistjsx',
      url: 'https://x.com/mistjsx',
      label: 'Thoughts & Updates',
      icon: <XIcon />,
      class: 'x-card'
    },
    {
      name: 'Sketchfab',
      handle: 'mistjs',
      url: 'https://sketchfab.com/mistjs',
      label: '3D Models & Assets',
      icon: <SketchfabIcon />,
      class: 'sketchfab-card'
    },
    {
      name: 'ArtStation',
      handle: 'mistjs',
      url: 'https://artstation.com/mistjs',
      label: 'Digital Art & Portfolios',
      icon: <ArtstationIcon />,
      class: 'artstation-card'
    },
    {
      name: 'Instagram',
      handle: '0nlyjs',
      url: 'https://instagram.com/0nlyjs',
      label: 'Visual Journal',
      icon: <InstagramIcon />,
      class: 'instagram-card'
    },
    {
      name: 'LinkedIn',
      handle: 'mistjs',
      url: 'https://linkedin.com/in/mistjs',
      label: 'Professional Network',
      icon: <LinkedInIcon />,
      class: 'linkedin-card'
    }
  ]

  return (
    <main className="app-container">
      <div className="top-glow"></div>
      
      {/* Profile/Hero Section */}
      <section className="hero-section">
        <h1 className="profile-name">Jnanachand Sahu</h1>
        
        <div className="profile-title">
          <span>Creative Technologist</span>
          <span className="divider"></span>
          <span>3D Artist</span>
          <span className="divider"></span>
          <span>Developer</span>
        </div>
      </section>
      
      {/* Social Grid Section */}
      <h2 className="social-grid-title">Connect with me</h2>
      
      <section className="social-grid">
        {socials.map((social, idx) => (
          <a
            key={idx}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`social-card ${social.class}`}
            aria-label={`${social.name} profile - ${social.handle}`}
          >
            <div className="card-icon-container">
              {social.icon}
            </div>
            <div className="card-info">
              <span className="card-label">{social.label}</span>
              <span className="card-handle">{social.handle}</span>
            </div>
            <div className="card-arrow">
              <ArrowIcon />
            </div>
          </a>
        ))}
      </section>

    </main>
  )
}

export default App
