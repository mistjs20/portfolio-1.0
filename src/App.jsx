import React, { useState } from "react";
import "./App.css";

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
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
  </svg>
);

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
);

const ArtstationIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
    <path d="M12 2L1.5 20h21L12 2zm-1.8 14.8l2.9-5.1 2.9 5.1H10.2z" />
  </svg>
);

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
);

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
);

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
);

const CopyIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
);

const CheckIcon = () => (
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
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const SendIcon = () => (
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
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const openModal = (e) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const handleCopyClick = (e) => {
    e.stopPropagation();
    navigator.clipboard
      .writeText("mistjs20@gmail.com")
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
      });
  };

  const handleGmailClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const url =
      "https://mail.google.com/mail/u/0/?view=cm&to=mistjs20@gmail.com";
    window.open(url, "_blank", "noopener,noreferrer");
    setIsModalOpen(false);
  };

  const socials = [
    {
      name: "GitHub",
      handle: "mistjsxr",
      url: "https://github.com/mistjsxr",
      label: "Development & Code",
      icon: <GitHubIcon />,
      class: "github-card",
    },
    {
      name: "X",
      handle: "mistjsxr",
      url: "https://x.com/mistjsxr",
      label: "Thoughts & Updates",
      icon: <XIcon />,
      class: "x-card",
    },
    {
      name: "Sketchfab",
      handle: "mistjs",
      url: "https://sketchfab.com/mistjs",
      label: "3D Models & Assets",
      icon: <SketchfabIcon />,
      class: "sketchfab-card",
    },
    {
      name: "ArtStation",
      handle: "mistjs",
      url: "https://artstation.com/mistjs",
      label: "Digital Art & Portfolios",
      icon: <ArtstationIcon />,
      class: "artstation-card",
    },
    {
      name: "Instagram",
      handle: "mistjsxr",
      url: "https://instagram.com/mistjsxr",
      label: "Visual Journal",
      icon: <InstagramIcon />,
      class: "instagram-card",
    },
    {
      name: "LinkedIn",
      handle: "mistjs",
      url: "https://linkedin.com/in/mistjs",
      label: "Professional Network",
      icon: <LinkedInIcon />,
      class: "linkedin-card",
    },
  ];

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

      {/* Contact Section */}
      <div className="contact-section">
        <button className="contact-button" onClick={openModal}>
          <span className="contact-text">Contact Me</span>
          <svg
            className="contact-icon"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            stroke="currentColor"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
        </button>
      </div>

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
            <div className="card-icon-container">{social.icon}</div>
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

      {/* Modal/Sub-window Overlay */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-btn"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close modal"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                stroke="currentColor"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <h3 className="modal-title">Contact Me</h3>
            <p className="modal-subtitle">
              Choose how you would like to connect
            </p>

            <div className="modal-body">
              {/* Top: Copy email option */}
              <div className="modal-copy-section">
                <span className="modal-section-label">Copy Email Address</span>
                <button
                  className={`modal-copy-bar ${copied ? "copied" : ""}`}
                  onClick={handleCopyClick}
                  title="Click to copy email address"
                >
                  <span className="modal-copy-address">mistjs20@gmail.com</span>
                  <div className="modal-copy-badge">
                    {copied ? (
                      <>
                        <span className="copy-badge-text">Copied</span>
                        <CheckIcon />
                      </>
                    ) : (
                      <>
                        <span className="copy-badge-text">Copy</span>
                        <CopyIcon />
                      </>
                    )}
                  </div>
                </button>
              </div>

              <div className="modal-separator">
                <span className="modal-separator-text">
                  or compose directly
                </span>
              </div>

              {/* Bottom: Gmail Direct Compose Button */}
              <div className="modal-gmail-section">
                <span className="modal-section-label">Open Gmail Compose</span>
                <button
                  className="modal-gmail-btn"
                  onClick={handleGmailClick}
                  title="Open Gmail compose tab"
                >
                  <div className="modal-gmail-icon">
                    <svg
                      viewBox="0 0 24 24"
                      width="22"
                      height="22"
                      fill="currentColor"
                    >
                      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  </div>
                  <span className="modal-gmail-text">Open in Gmail</span>
                  <div className="modal-gmail-arrow">
                    <ArrowIcon />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
