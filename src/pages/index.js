import React, { useEffect, useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { graphql, Link, useStaticQuery } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';
import styled from 'styled-components';
import { Layout } from '@components';
import { Icon } from '@components/icons';
import { email, socialMedia } from '@config';

const StyledHome = styled.div`
  min-height: 100vh;
  background: var(--navy);
  color: var(--slate);
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 1.625;

  .spotlight {
    position: fixed;
    inset: 0;
    z-index: 30;
    pointer-events: none;
    background: radial-gradient(
      600px at var(--spotlight-x, 0px) var(--spotlight-y, 0px),
      rgba(224, 224, 224, 0.035),
      transparent 80%
    );
    transition: background 120ms ease-out;
  }

  .page-shell {
    display: flex;
    gap: 16px;
    width: 100%;
    max-width: 1280px;
    min-height: 100vh;
    margin: 0 auto;
    padding: 0 48px;
  }

  .profile {
    position: sticky;
    top: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    flex-shrink: 1;
    width: 48%;
    height: 100vh;
    max-height: 100vh;
    padding: 96px 0;
  }

  .profile h1 {
    margin: 0;
    color: var(--lightest-slate);
    font-size: 48px;
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1;
  }

  .profile h2 {
    margin: 12px 0 0;
    color: var(--lightest-slate);
    font-size: 20px;
    font-weight: 500;
    letter-spacing: -0.015em;
    line-height: 1.4;
  }

  .profile-intro {
    max-width: 320px;
    margin: 16px 0 0;
    color: var(--slate);
    line-height: 1.5;
  }

  .profile-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px 20px;
    margin-top: 24px;
  }

  .profile-actions a {
    color: var(--lightest-slate);
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  .profile-actions a:hover,
  .profile-actions a:focus-visible {
    color: var(--green);
  }

  .section-nav {
    width: max-content;
    margin-top: 52px;
  }

  .section-nav ul,
  .social-list,
  .card-list,
  .tag-list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .section-nav a {
    display: flex;
    align-items: center;
    gap: 16px;
    width: max-content;
    padding: 10px 0;
    color: var(--dark-slate);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.1em;
    line-height: 1;
    text-transform: uppercase;
  }

  .section-nav a:hover,
  .section-nav a:focus-visible,
  .section-nav a.active {
    color: var(--lightest-slate);
  }

  .section-nav .nav-line {
    display: block;
    width: 32px;
    height: 1px;
    background: var(--dark-slate);
    transition: width 180ms ease, background-color 180ms ease;
  }

  .section-nav a:hover .nav-line,
  .section-nav a:focus-visible .nav-line,
  .section-nav a.active .nav-line {
    width: 64px;
    background: var(--lightest-slate);
  }

  .social-list {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .social-list a {
    display: flex;
    width: 24px;
    height: 24px;
    color: var(--slate);
    transition: color 180ms ease, transform 180ms ease;
  }

  .social-list a:hover,
  .social-list a:focus-visible {
    color: var(--lightest-slate);
    transform: translateY(-2px);
  }

  .content {
    flex-shrink: 1;
    width: 52%;
    max-width: none;
    min-height: 100vh;
    margin: 0;
    padding: 96px 0;
  }

  .section {
    width: 100%;
    max-width: none;
    margin: 0 0 144px;
    padding: 0;
    scroll-margin-top: 96px;
  }

  #about {
    margin-bottom: 64px;
  }

  .section-title {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .about-copy p {
    margin: 0 0 16px;
  }

  .about-copy strong,
  .about-copy a,
  .footer a {
    color: var(--light-slate);
    font-weight: 500;
  }

  .about-copy a:hover,
  .about-copy a:focus-visible,
  .footer a:hover,
  .footer a:focus-visible {
    color: var(--green);
  }

  .experience-card,
  .project-card {
    position: relative;
    display: grid;
    grid-template-columns: repeat(8, minmax(0, 1fr));
    gap: 16px;
    margin: 0 -24px 16px;
    padding: 16px 24px;
    border-radius: 6px;
    transition: opacity 180ms ease, background-color 180ms ease, box-shadow 180ms ease;
  }

  .experience-card:hover,
  .experience-card:focus-within,
  .project-card:hover,
  .project-card:focus-within {
    background: var(--light-navy);
    box-shadow: 0 0 0 1px var(--lightest-navy) inset, 0 12px 28px -16px var(--navy-shadow);
  }

  .experience-date {
    grid-column: span 2 / span 2;
    padding-top: 2px;
    color: var(--dark-slate);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.025em;
    line-height: 1.5;
    text-transform: uppercase;
  }

  .experience-body {
    grid-column: span 6 / span 6;
  }

  .card-title {
    margin: 0;
    color: var(--lightest-slate);
    font-size: 16px;
    font-weight: 500;
    line-height: 1.35;
  }

  .card-title a {
    color: inherit;
    position: static;
  }

  .card-title a:after {
    content: '';
    position: absolute;
    inset: 0;
  }

  .card-title .arrow {
    display: inline-block;
    margin-left: 4px;
    font-size: 14px;
    transition: transform 180ms ease;
  }

  .experience-card:hover .card-title,
  .experience-card:focus-within .card-title,
  .project-card:hover .card-title,
  .project-card:focus-within .card-title {
    color: var(--green);
  }

  .experience-card:hover .arrow,
  .experience-card:focus-within .arrow,
  .project-card:hover .arrow,
  .project-card:focus-within .arrow {
    transform: translate(3px, -3px);
  }

  .card-description {
    margin: 8px 0 0;
    color: var(--slate);
    font-size: 14px;
    line-height: 1.5;
  }

  .project-details p {
    margin: 0 0 8px;
  }

  .project-details p:last-child {
    margin-bottom: 0;
  }

  .experience-highlights ul {
    margin: 0;
    padding-left: 18px;
    list-style: disc;
  }

  .experience-highlights li + li {
    margin-top: 8px;
  }

  .tag-list {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 12px;
  }

  .tag-list li {
    border-radius: 999px;
    padding: 4px 12px;
    background: var(--green-tint);
    color: var(--green);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.65;
  }

  .project-cover,
  .project-placeholder {
    grid-column: span 2 / span 2;
    align-self: start;
    width: 100%;
    aspect-ratio: 16 / 10;
    margin-top: 2px;
    overflow: hidden;
    border: 1px solid var(--lightest-navy);
    border-radius: 4px;
    background: var(--light-navy);
  }

  .project-cover .gatsby-image-wrapper {
    width: 100%;
    height: 100%;
    filter: grayscale(100%);
    transition: filter 180ms ease;
  }

  .project-card:hover .project-cover .gatsby-image-wrapper,
  .project-card:focus-within .project-cover .gatsby-image-wrapper {
    filter: none;
  }

  .project-placeholder {
    display: grid;
    place-items: center;
    background: linear-gradient(145deg, #454545, #242424);
    color: var(--green);
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.04em;
  }

  .project-body {
    grid-column: span 6 / span 6;
  }

  .project-links {
    position: relative;
    z-index: 2;
    display: flex;
    gap: 12px;
    margin-top: 12px;
  }

  .project-links a {
    display: flex;
    width: 18px;
    height: 18px;
    color: var(--slate);
  }

  .project-links a:hover,
  .project-links a:focus-visible {
    color: var(--green);
  }

  .inline-arrow-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: 24px;
    color: var(--lightest-slate);
    font-size: 16px;
    font-weight: 600;
  }

  .inline-arrow-link .arrow {
    transition: transform 180ms ease;
  }

  .inline-arrow-link:hover,
  .inline-arrow-link:focus-visible {
    color: var(--green);
  }

  .inline-arrow-link:hover .arrow,
  .inline-arrow-link:focus-visible .arrow {
    transform: translate(3px, -3px);
  }

  .footer {
    max-width: 448px;
    padding: 0 0 16px;
    color: var(--dark-slate);
    font-size: 14px;
    line-height: 1.5;
  }

  .footer p {
    margin: 0 0 20px;
  }

  .profile h1 a:hover,
  .profile h1 a:focus-visible {
    color: inherit;
  }

  @media (max-width: 1023px) {
    .spotlight {
      display: none;
    }

    .page-shell {
      display: block;
      padding: 0 48px;
    }

    .profile {
      position: relative;
      display: block;
      width: 100%;
      height: auto;
      max-height: none;
      padding: 80px 0 0;
    }

    .section-nav {
      display: none;
    }

    .social-list {
      margin-top: 32px;
    }

    .content {
      width: 100%;
      min-height: auto;
      padding: 96px 0;
    }

    .section {
      margin-bottom: 96px;
      scroll-margin-top: 64px;
    }

    .section-title {
      position: sticky;
      top: 0;
      z-index: 20;
      width: auto;
      height: auto;
      margin: 0 -48px 32px;
      padding: 20px 48px;
      overflow: visible;
      clip: auto;
      background: rgba(23, 23, 23, 0.92);
      color: var(--lightest-slate);
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.1em;
      line-height: 1.25;
      text-transform: uppercase;
      white-space: normal;
      backdrop-filter: blur(10px);
    }
  }

  @media (max-width: 639px) {
    .page-shell {
      padding: 0 24px;
    }

    .profile {
      padding-top: 48px;
    }

    .profile h1 {
      font-size: 36px;
      line-height: 1.1;
    }

    .profile h2 {
      font-size: 18px;
    }

    .content {
      padding-top: 80px;
    }

    .section {
      margin-bottom: 80px;
    }

    .section-title {
      margin-right: -24px;
      margin-left: -24px;
      padding-right: 24px;
      padding-left: 24px;
    }

    .experience-card,
    .project-card {
      display: block;
      margin: 0 -16px 24px;
      padding: 16px;
    }

    .experience-date {
      margin-bottom: 8px;
    }

    .project-cover,
    .project-placeholder {
      order: 2;
      width: 200px;
      max-width: 65%;
      margin: 16px 0 0;
    }

    .project-card {
      display: flex;
      flex-direction: column;
    }

    .project-body {
      order: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .spotlight {
      display: none;
    }

    *,
    *:before,
    *:after {
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

const navItems = [
  { name: 'About', url: '#about' },
  { name: 'Experience', url: '#experience' },
  { name: 'Projects', url: '#projects' },
];

const initials = title =>
  title
    .split(/\s+/)
    .map(word => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

const Tags = ({ items, label = 'Technologies used' }) =>
  items?.length ? (
    <ul className="tag-list" aria-label={label}>
      {items.map(item => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  ) : null;

Tags.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string),
  label: PropTypes.string,
};

const IndexPage = ({ location }) => {
  const data = useStaticQuery(graphql`
    query HomePageQuery {
      jobs: allMarkdownRemark(
        filter: {
          fileAbsolutePath: { regex: "/content/jobs/" }
          frontmatter: { showInExperience: { eq: true } }
        }
        sort: { fields: [frontmatter___date], order: DESC }
      ) {
        edges {
          node {
            html
            frontmatter {
              title
              company
              range
              url
              tech
            }
          }
        }
      }
      featured: allMarkdownRemark(
        filter: { fileAbsolutePath: { regex: "/content/featured/" } }
        sort: { fields: [frontmatter___date], order: DESC }
      ) {
        edges {
          node {
            html
            frontmatter {
              title
              tech
              github
              external
              coverAlt
              cover {
                childImageSharp {
                  gatsbyImageData(width: 260, placeholder: BLURRED, formats: [AUTO, WEBP, AVIF])
                }
              }
            }
          }
        }
      }
    }
  `);

  const [activeSection, setActiveSection] = useState('about');
  const spotlightRef = useRef(null);
  const projects = useMemo(() => {
    const order = ['USC NASA SUITS Team', 'Creo', 'Bixie', 'StudyLive'];
    return data.featured.edges
      .map(({ node }) => node)
      .sort((a, b) => order.indexOf(a.frontmatter.title) - order.indexOf(b.frontmatter.title));
  }, [data.featured.edges]);

  useEffect(() => {
    let frame;

    const updateActiveSection = () => {
      frame = null;
      const marker = Math.min(window.innerHeight * 0.35, 260);
      const current = navItems
        .map(item => document.querySelector(item.url))
        .filter(Boolean)
        .find(section => {
          const rect = section.getBoundingClientRect();
          return rect.top <= marker && rect.bottom > marker;
        });

      if (current) {
        setActiveSection(current.id);
      }
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  useEffect(() => {
    const onMouseMove = event => {
      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty('--spotlight-x', `${event.clientX}px`);
        spotlightRef.current.style.setProperty('--spotlight-y', `${event.clientY}px`);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <Layout location={location}>
      <StyledHome>
        <div className="spotlight" ref={spotlightRef} aria-hidden="true" />

        <div className="page-shell">
          <header className="profile">
            <div>
              <h1>
                <a href="/">Miguelcloid Reniva</a>
              </h1>
              <h2>Software Developer</h2>
              <p className="profile-intro">
                Software developer building applications, solving problems, and learning through
                collaboration.
              </p>

              <div className="profile-actions">
                <a href="/resume.pdf">Résumé ↗</a>
                <a href={`mailto:${email}`}>Email ↗</a>
              </div>

              <nav className="section-nav" aria-label="In-page navigation">
                <ul>
                  {navItems.map(item => (
                    <li key={item.url}>
                      <a
                        href={item.url}
                        className={activeSection === item.url.slice(1) ? 'active' : ''}>
                        <span className="nav-line" aria-hidden="true" />
                        <span>{item.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <ul className="social-list" aria-label="Social media">
              {socialMedia.map(({ name, url }) => (
                <li key={name}>
                  <a href={url} aria-label={name}>
                    <Icon name={name} />
                  </a>
                </li>
              ))}
            </ul>
          </header>

          <main className="content" id="main-content" tabIndex="-1">
            <section className="section" id="about" aria-labelledby="about-heading">
              <h2 className="section-title" id="about-heading">
                About
              </h2>
              <div className="about-copy">
                <p>
                  I&apos;m a software developer with a bachelor&apos;s degree in Computer Science:
                  Game Design from UC Santa Cruz. I&apos;m currently pursuing a master&apos;s in
                  Computer Science at the University of Southern California. My experience spans
                  application development, React, test automation, and troubleshooting.
                </p>
              </div>
            </section>

            <section className="section" id="experience" aria-labelledby="experience-heading">
              <h2 className="section-title" id="experience-heading">
                Experience
              </h2>
              <ol className="card-list">
                {data.jobs.edges.map(({ node }) => {
                  const { company, range, tech, title, url } = node.frontmatter;
                  return (
                    <li className="experience-card" key={`${company}-${title}`}>
                      <div className="experience-date">{range}</div>
                      <div className="experience-body">
                        <h3 className="card-title">
                          {url ? (
                            <a href={url}>
                              {title} · {company}
                              <span className="arrow" aria-hidden="true">
                                ↗
                              </span>
                            </a>
                          ) : (
                            <>
                              {title} · {company}
                            </>
                          )}
                        </h3>
                        <div
                          className="card-description experience-highlights"
                          dangerouslySetInnerHTML={{ __html: node.html }}
                        />
                        <Tags items={tech} label="Skills and tools" />
                      </div>
                    </li>
                  );
                })}
              </ol>
              <a className="inline-arrow-link" href="/resume.pdf">
                View Full Résumé <span className="arrow">↗</span>
              </a>
            </section>

            <section className="section" id="projects" aria-labelledby="projects-heading">
              <h2 className="section-title" id="projects-heading">
                Projects
              </h2>
              <ul className="card-list">
                {projects.map(node => {
                  const { cover, coverAlt, external, github, tech, title } = node.frontmatter;
                  const image = cover ? getImage(cover) : null;
                  const destination = external || github;
                  return (
                    <li className="project-card" key={title}>
                      {image ? (
                        <div className="project-cover">
                          <GatsbyImage image={image} alt={coverAlt || `${title} project preview`} />
                        </div>
                      ) : (
                        <div className="project-placeholder" aria-hidden="true">
                          {initials(title)}
                        </div>
                      )}
                      <div className="project-body">
                        <h3 className="card-title">
                          <a href={destination}>
                            {title}
                            <span className="arrow" aria-hidden="true">
                              ↗
                            </span>
                          </a>
                        </h3>
                        <div
                          className="card-description project-details"
                          dangerouslySetInnerHTML={{ __html: node.html }}
                        />
                        <Tags items={tech} label="Technologies and skills" />
                        {github && (
                          <div className="project-links">
                            <a href={github} aria-label={`${title} on GitHub`}>
                              <Icon name="GitHub" />
                            </a>
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
              <Link className="inline-arrow-link" to="/archive">
                View Full Project Archive <span className="arrow">→</span>
              </Link>
            </section>

            <footer className="footer">
              <p>
                Have a role, project, or idea you&apos;d like to discuss?{' '}
                <a href={`mailto:${email}`}>Send me a note.</a>
              </p>
              <p>
                Built by Miguelcloid Reniva with Gatsby and styled-components. The redesign is
                inspired by{' '}
                <a href="https://brittanychiang.com/">Brittany Chiang&apos;s portfolio</a>.
              </p>
            </footer>
          </main>
        </div>
      </StyledHome>
    </Layout>
  );
};

IndexPage.propTypes = {
  location: PropTypes.object.isRequired,
};

export default IndexPage;
