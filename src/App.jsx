import { useState } from "react";
import {
  FaInstagram,
  FaYoutube,
  FaSpotify,
  FaAmazon,
  FaPlay,
} from "react-icons/fa";
import Navbar from "./components/Navbar";
import Repertoire from "./components/Repertoire";
import { links, recordings } from "./data/music";
import { awards, experiences } from "./data/catalog";

function ExternalLink({ href, children, className = "", ...props }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...props}
    >
      {children}
    </a>
  );
}

function Performances() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(recordings[0]);
  const [playing, setPlaying] = useState(false);
  const filtered = recordings.filter(
    (item) => category === "All" || item.category === category,
  );
  return (
    <section
      id="performances"
      className="section performances-section"
      aria-labelledby="performances-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">IN PERFORMANCE</p>
          <h2 id="performances-title">
            The music,
            <br />
            <em>in the moment.</em>
          </h2>
        </div>
        <ExternalLink href={links.youtube} className="text-link">
          Explore the YouTube channel
        </ExternalLink>
      </div>
      <div className="performance-layout">
        <div className="featured-performance">
          <div className="video-stage">
            {playing ? (
              <iframe
                key={selected.id}
                src={`https://www.youtube-nocookie.com/embed/${selected.id}?autoplay=1&rel=0`}
                title={`${selected.composer}: ${selected.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                className="video-poster"
                aria-label={`Play ${selected.title} by ${selected.composer}`}
                onClick={() => setPlaying(true)}
              >
                <img
                  src={`https://i.ytimg.com/vi/${selected.id}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                  width="480"
                  height="360"
                />
                <span className="play-button">
                  <FaPlay aria-hidden="true" />
                </span>
                <span className="poster-label">WATCH PERFORMANCE</span>
              </button>
            )}
          </div>
          <p className="eyebrow video-composer">{selected.composer}</p>
          <h3>{selected.title}</h3>
          <p className="performance-detail">{selected.detail}</p>
          <ExternalLink
            href={`https://www.youtube.com/watch?v=${selected.id}`}
            className="text-link watch-external"
          >
            Watch on YouTube
          </ExternalLink>
        </div>
        <div className="performance-picker">
          <div
            className="filter-tabs"
            role="group"
            aria-label="Filter performances"
          >
            {["All", "Solo", "Chamber"].map((type) => (
              <button
                key={type}
                type="button"
                aria-pressed={category === type}
                onClick={() => {
                  setCategory(type);
                  const first = recordings.find(
                    (r) => type === "All" || r.category === type,
                  );
                  if (type !== "All" && selected.category !== type) {
                    setSelected(first);
                    setPlaying(false);
                  }
                }}
              >
                {type}
              </button>
            ))}
          </div>
          <div className="recording-list">
            {filtered.map((recording) => (
              <button
                key={recording.id}
                type="button"
                className={`recording-item ${selected.id === recording.id ? "is-selected" : ""}`}
                aria-pressed={selected.id === recording.id}
                onClick={() => {
                  setSelected(recording);
                  setPlaying(false);
                }}
              >
                <span>
                  <span className="recording-composer">
                    {recording.composer}
                  </span>
                  <span className="recording-title">{recording.title}</span>
                </span>
                <FaPlay aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Biography() {
  return (
    <section
      id="bio"
      className="section biography-section"
      aria-labelledby="bio-title"
    >
      <div className="bio-photo">
        <img
          src="/images/eugene-about.webp"
          alt="Eugene Lee holding his flute"
          width="1000"
          height="1500"
          loading="lazy"
        />
        <span className="photo-caption">SEOUL · BOSTON · NEW HAVEN</span>
      </div>
      <div className="bio-copy">
        <p className="eyebrow">ABOUT EUGENE</p>
        <h2 id="bio-title">
          A life
          <br />
          <em>in music.</em>
        </h2>
        <p className="lead">
          Eugene Lee is a flutist and piccolo player at Yale University,
          performing with the Yale Symphony Orchestra.
        </p>
        <p>
          His musical journey began at Korea’s Yewon School before continuing at
          the New England Conservatory Preparatory School in Boston. At NEC, he
          studied with Nina Barwell, served as principal flutist of the Youth
          Philharmonic Orchestra under Juliano Aniceto, and performed with the
          Honors Woodwind Quintet.
        </p>
        <p>
          A National YoungArts Winner in 2024 and 2025, Eugene’s work spans solo
          recitals, chamber music, and orchestral performance. His debut album,{" "}
          <em>Going Solo</em>, explores the expressive possibilities of
          unaccompanied flute through twentieth-century repertoire.
        </p>
        <p>
          He has performed with the Boston Ballet Next Generation Orchestra,
          toured Greece with NEC’s Youth Symphony, and appeared as a guest
          soloist with the Boston City Showcase.
        </p>
        <ExternalLink href={links.press} className="press-link">
          <span className="eyebrow">FEATURED BY FROM THE TOP’S DAILY JOY</span>
          <span>“Wartime Flute”</span>
          <span className="text-link">Watch the feature</span>
        </ExternalLink>
      </div>
      <div className="credentials" id="resume">
        <div className="credentials-intro">
          <p className="eyebrow">MUSICAL BACKGROUND</p>
          <h3>
            On stage.
            <br />
            Along the way.
          </h3>
        </div>
        <div className="credentials-details">
          <details open>
            <summary>
              Ensembles & performances<span aria-hidden="true">+</span>
            </summary>
            <div className="credential-rows">
              <div className="credential-row">
                <div>
                  <h4>Yale Symphony Orchestra</h4>
                  <p>Flute & piccolo · Yale University</p>
                </div>
                <span>Current</span>
              </div>
              {experiences.map((item) => (
                <div key={item.t} className="credential-row">
                  <div>
                    <h4>{item.t}</h4>
                    {item.sub && <p>{item.sub}</p>}
                  </div>
                  <span>{item.d}</span>
                </div>
              ))}
            </div>
          </details>
          <details>
            <summary>
              Awards & recognition<span aria-hidden="true">+</span>
            </summary>
            <div className="credential-rows">
              {awards.map((item) => (
                <div key={item.title} className="credential-row">
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.sub}</p>
                  </div>
                  <span>{item.date}</span>
                </div>
              ))}
            </div>
          </details>
          <details>
            <summary>
              Musical education<span aria-hidden="true">+</span>
            </summary>
            <div className="credential-rows">
              <div className="credential-row">
                <div>
                  <h4>New England Conservatory Preparatory School</h4>
                  <p>Boston, Massachusetts · Flute studies with Nina Barwell</p>
                </div>
                <span>2022–2025</span>
              </div>
              <div className="credential-row">
                <div>
                  <h4>Yewon School · 예원학교</h4>
                  <p>Seoul, South Korea · Classical Flute Performance</p>
                </div>
                <span>2020–2021</span>
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">FLUTIST & PICCOLO PLAYER</p>
            <h1 id="hero-title">
              Eugene
              <br />
              <em>Lee.</em>
            </h1>
            <p className="hero-description">
              A voice in the music.
              <br />A life in the making.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#discography">
                <FaPlay aria-hidden="true" />
                Listen to the music
              </a>
              <a className="text-link" href="#performances">
                Watch performances
              </a>
            </div>
            <div className="hero-location">
              <span>YALE UNIVERSITY</span>
              <span>NEW HAVEN, CONNECTICUT</span>
            </div>
          </div>
          <div className="hero-portrait">
            <img
              src="/images/eugene-portrait.webp"
              width="1400"
              height="2100"
              alt="Flutist Eugene Lee with his flute"
              fetchpriority="high"
            />
            <div className="portrait-label">
              <span>FLUTE</span>
              <span>PICCOLO</span>
            </div>
          </div>
          <div className="hero-bottom">
            <span>SOLO · CHAMBER · ORCHESTRAL</span>
            <a href="#discography">Discover the music</a>
          </div>
        </section>
        <div
          className="recognition-strip"
          aria-label="Selected musical affiliations"
        >
          <span>Yale Symphony Orchestra</span>
          <span>YoungArts ’24 & ’25</span>
          <span>New England Conservatory Prep</span>
        </div>
        <section
          id="discography"
          className="album-section"
          aria-labelledby="album-title"
        >
          <div className="album-inner">
            <div className="album-art">
              <img
                src="/images/going-solo.webp"
                alt="Going Solo album cover"
                width="900"
                height="900"
                loading="lazy"
              />
            </div>
            <div className="album-copy">
              <p className="eyebrow">THE DEBUT ALBUM · 2024</p>
              <h2 id="album-title">
                Going <em>Solo.</em>
              </h2>
              <p className="album-subtitle">
                20th-Century Virtuosities
                <br />
                for Solo Flute
              </p>
              <p className="album-description">
                One instrument. A world of expression.
                <br />
                An exploration of the flute, entirely on its own.
              </p>
              <div className="album-platforms">
                <ExternalLink
                  href={links.album}
                  className="button button-light"
                >
                  <FaSpotify aria-hidden="true" />
                  Spotify
                </ExternalLink>
                <ExternalLink
                  href={links.youtubeAlbum}
                  className="platform-link"
                >
                  <FaYoutube aria-hidden="true" />
                  YouTube Music
                </ExternalLink>
                <ExternalLink href={links.amazon} className="platform-link">
                  <FaAmazon aria-hidden="true" />
                  Amazon Music
                </ExternalLink>
              </div>
              <p className="release-date">Released October 14, 2024</p>
            </div>
          </div>
        </section>
        <Performances />
        <Biography />
        <Repertoire />
        <section
          id="contact"
          className="contact-section"
          aria-labelledby="contact-title"
        >
          <div className="contact-image">
            <img
              src="/images/eugene-backstage.webp"
              alt="Eugene Lee standing in a rehearsal-room doorway"
              width="1000"
              height="1500"
              loading="lazy"
            />
          </div>
          <div className="contact-copy">
            <p className="eyebrow">KEEP IN TOUCH</p>
            <h2 id="contact-title">
              The next
              <br />
              <em>musical chapter.</em>
            </h2>
            <p>
              For performances, collaborations, or simply a conversation about
              music.
            </p>
            <ExternalLink href={links.instagram} className="button button-dark">
              <FaInstagram aria-hidden="true" />
              Get in touch on Instagram
            </ExternalLink>
            <div className="contact-socials">
              <ExternalLink href={links.youtube}>YouTube</ExternalLink>
              <ExternalLink href={links.spotify}>Spotify</ExternalLink>
              <ExternalLink href={links.amazon}>Amazon Music</ExternalLink>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <a className="footer-wordmark" href="#home">
          Eugene Lee
        </a>
        <p>FLUTE & PICCOLO</p>
        <span>© {new Date().getFullYear()} Eugene Lee</span>
        <a href="#home" className="text-link">
          Back to top
        </a>
      </footer>
    </>
  );
}
