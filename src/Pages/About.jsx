import { useEffect, useRef } from "react";
import Header from "../components/Header";

const About = () => {
  const sectionRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    sectionRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const addRef = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500&display=swap');

        .about-root {
          min-height: 100vh;
          background-color: #B0E4CC;
          font-family: 'DM Sans', sans-serif;
          color: #1a1714;
          padding: 0;
          overflow-x: hidden;
          position: relative;
        }

        .about-root::before {
          content: '';
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
        }

        .about-content {
          position: relative;
          z-index: 1;
          max-width: 860px;
          margin: 0 auto;
          padding: 80px 24px 100px;
        }

        .about-hero {
          text-align: left;
          margin-bottom: 72px;
          padding-bottom: 48px;
          border-bottom: 2px solid #1a1714;
          position: relative;
        }

        .about-eyebrow {
          display: inline-block;
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: black;
          background: #B0E4CC;
          border: 1px solid black;
          padding: 5px 14px;
          border-radius: 2px;
          margin-bottom: 28px;
        }

        .about-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(52px, 9vw, 96px);
          font-weight: 900;
          line-height: 0.92;
          letter-spacing: -0.03em;
          color: #1a1714;
          margin: 0 0 28px;
        }

        .about-title em {
          font-style: italic;
          color: #408A71;
        }

        .about-subtitle {
          font-size: 16px;
          font-weight: 300;
          line-height: 1.7;
          color: #5a4d3e;
          max-width: 520px;
        }

        .about-hero-deco {
          position: absolute;
          right: 0;
          top: 0;
          font-size: 120px;
          line-height: 1;
          opacity: 0.07;
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          pointer-events: none;
          color: #1a1714;
        }

        .fade-up {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .fade-up.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .about-section {
          display: grid;
          grid-template-columns: 180px 1fr;
          gap: 0 48px;
          margin-bottom: 56px;
          padding-bottom: 56px;
          border-bottom: 1px solid black;
          align-items: start;
        }

        .about-section:last-of-type {
          border-bottom: none;
          margin-bottom: 0;
        }

        .section-label {
          padding-top: 6px;
          position: relative;
        }

        .section-num {
          display: block;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: black;
          margin-bottom: 6px;
        }

        .section-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 20px;
          font-weight: 700;
          line-height: 1.2;
          color: #1a1714;
          margin: 0;
        }

        .section-body {
          flex: 1;
        }

        .section-body p {
          font-size: 15px;
          font-weight: 300;
          line-height: 1.8;
          color: #4a3d30;
          margin: 0 0 16px;
        }

        .section-body p:last-child {
          margin-bottom: 0;
        }

        /* ─── Feature tags ─── */
        .tag-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 20px;
        }

        .tag {
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.06em;
          padding: 5px 13px;
          border: 1.5px solid #1a1714;
          border-radius: 100px;
          background: transparent;
          color: #1a1714;
          transition: background 0.2s, color 0.2s;
        }

        .tag:hover {
          background: #1a1714;
          color: #f5f0e8;
        }

        /* ─── Credit card ─── */
        .credit-card {
          background: #408A71;
          color: #f5f0e8;
          border-radius: 4px;
          padding: 32px 36px;
          margin-top: 8px;
          position: relative;
          overflow: hidden;
        }

        .credit-card::before {
          content: '❝';
          position: absolute;
          top: -10px;
          right: 24px;
          font-size: 96px;
          opacity: 0.07;
          font-family: Georgia, serif;
          line-height: 1;
        }

        .credit-label {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: black;
          margin-bottom: 12px;
          display: block;
        }

        .credit-name {
          font-family: 'Playfair Display', serif;
          font-size: 26px;
          font-weight: 700;
          margin: 0 0 10px;
        }

        .credit-desc {
          font-size: 14px;
          font-weight: 300;
          line-height: 1.7;
          color: white;
          margin: 0 0 22px;
        }

        .credit-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 500;
          color: black;
          text-decoration: none;
          border: 1px solid rgba(245, 240, 232, 0.25);
          padding: 9px 18px;
          border-radius: 2px;
          transition: background 0.2s, border-color 0.2s;
          letter-spacing: 0.04em;
        }

        .credit-link:hover {
          background: rgba(245, 240, 232, 0.1);
          border-color: rgba(245, 240, 232, 0.5);
        }

        .credit-link svg {
          width: 14px;
          height: 14px;
          flex-shrink: 0;
        }

        /* ─── Footer stamp ─── */
        .about-stamp {
          margin-top: 72px;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .stamp-line {
          flex: 1;
          height: 1px;
          background: black;
        }

        .stamp-text {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #285A48;
          white-space: nowrap;
        }

        /* ─── Responsive ─── */
        @media (max-width: 640px) {
          .about-content {
            padding: 52px 20px 72px;
          }

          .about-hero {
            margin-bottom: 48px;
          }

          .about-hero-deco {
            display: none;
          }

          .about-section {
            grid-template-columns: 1fr;
            gap: 16px 0;
            margin-bottom: 40px;
            padding-bottom: 40px;
          }

          .section-label {
            display: flex;
            align-items: center;
            gap: 10px;
            padding-top: 0;
          }

          .section-num {
            margin-bottom: 0;
          }

          .credit-card {
            padding: 24px 22px;
          }
        }
      `}</style>

      <div className="about-root">

        <Header />
        <div className="about-content">

          <header className="about-hero fade-up visible">
            <h1 className="about-title">
              About<br /><em>Cash</em><br />flow.
            </h1>
            <p className="about-subtitle">
              A personal project built to understand React from the ground up, one component at a time.
            </p>
            <span className="about-hero-deco" aria-hidden>₹</span>
          </header>

          <div className="about-section fade-up" ref={addRef}>
            <div className="section-label">
              <span className="section-num">01</span>
              <h2 className="section-title">Why This Exists</h2>
            </div>
            <div className="section-body">
              <p>
                Cash Flow is not a production application and that's entirely intentional. This project was built purely as a learning exercise to explore the fundamentals of React. The goal was simple: get hands on experience with the concepts that make React what it is, without shortcuts.
              </p>
              <p>
                Every line of code here was written as part of a deliberate effort to understand how components, state, and props work together in a real project  not just in isolated examples.
              </p>
            </div>
          </div>

          <div className="about-section fade-up" ref={addRef}>
            <div className="section-label">
              <span className="section-num">02</span>
              <h2 className="section-title">What Cash Flow Does</h2>
            </div>
            <div className="section-body">
              <p>
                Cash Flow is a simple expense tracker that lets you log daily expenses, categorize them, and visualize your spending patterns. You can add expenses with a description, amount, and category and instantly see a breakdown of where your money is going through interactive charts and summaries.
              </p>
              <p>
                The project covers everything from managing local state and handling form inputs to rendering dynamic charts with Recharts and structuring a clean, component based UI. Nothing fancy just the essentials, done right.
              </p>
              <div className="tag-row">
                {["React", "Vite", "Recharts", "Tailwind CSS v4", "useState", "Props", "Component Design"].map((t) => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="about-section fade-up" ref={addRef}>
            <div className="section-label">
              <span className="section-num">03</span>
              <h2 className="section-title">What I Learned</h2>
            </div>
            <div className="section-body">
              <p>
                Building Cash Flow was a deep dive into the React fundamentals component composition, lifting state up, controlled inputs, conditional rendering, and passing data through props. Working with a real dataset of expenses also made abstract concepts feel concrete and meaningful.
              </p>
              <p>
                Beyond React, the project introduced me to the developer toolchain: setting up Vite for blazing fast builds, working with Tailwind CSS v4's new configuration style, and integrating a third-party chart library. The bugs I debugged along the way taught me more than any tutorial could.
              </p>
            </div>
          </div>

          <div className="about-section fade-up" ref={addRef}>
            <div className="section-label">
              <span className="section-num">04</span>
              <h2 className="section-title">Credit</h2>
            </div>
            <div className="section-body">
              <div className="credit-card">
                <span className="credit-label">This project is built watching tutorials</span>
                <p className="credit-desc">
                  This project was built by following a tutorial by <span className="font-semibold">Coder 29</span>. Their clear, beginner friendly teaching style made React approachable and enjoyable to learn. All credit for the project concept and initial structure goes to them.
                </p>
                <a
                  href="https://youtu.be/o5e0dGO-u3s?si=5y_2vO9BpU3yRRUa"
                  className="credit-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  View YouTube Channel
                </a>
              </div>
            </div>
          </div>

          <div className="about-stamp fade-up" ref={addRef}>
            <div className="stamp-line" />
            <span className="stamp-text">Cash Flow · Made to Learn</span>
            <div className="stamp-line" />
          </div>

        </div>
      </div>
    </>
  );
};

export default About;
