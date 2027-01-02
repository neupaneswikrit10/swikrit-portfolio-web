import { useEffect, useRef, useState } from 'react'
import './App.css'

import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaEnvelope,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaArrowRight,
  FaBars,
} from 'react-icons/fa'

const achievements = [
  {
    number: '01',
    year: '2025',
    event: 'Asian Youth Para Games',
    location: 'Dubai, UAE',
    result: 'SILVER MEDAL',
    detail: 'U23 Men’s Singles · Class 6–7',
    image: '/images/dubai.jpg',
    folder: 'Dubai',
  },
  {
    number: '02',
    year: '2026',
    event: '5th Asian Para Games',
    location: 'Aichi-Nagoya, Japan',
    result: 'TEAM NEPAL',
    detail: 'Represented Nepal · Para Table Tennis',
    image: '/images/japan.jpg',
    folder: 'Japan',
  },
  {
    number: '03',
    year: '2026',
    event: '3rd North East Para Sports Meet',
    location: 'Guwahati, India',
    result: 'GOLD MEDAL',
    detail: 'Para Table Tennis Singles · Class 6–8',
    image: '/images/guwahati.jpg',
    folder: 'Guwahati',
  },
]

// Generate photos using the exact folder and filename structure.
const makePhotos = (folder, count) =>
  Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    src: `/images/gallery/${folder}/photo-(${index + 1}).jpeg`,
  }))

// Tournament photographs
const tournamentPhotos = {
  Dubai: makePhotos('Dubai', 9),
  Japan: makePhotos('Japan', 6),
  Guwahati: makePhotos('Guwahati', 18),
}

// Main gallery categories
const galleryCategories = [
  {
    name: 'MYSELF',
    photos: makePhotos('Myself', 23),
  },
  {
    name: 'COACH',
    photos: makePhotos('Coach', 4),
  },
  {
    name: 'MEDIA COVERAGE',
    photos: makePhotos('Media_Coverage', 13),
  },
]

function GalleryRow({ category, onPhotoClick }) {
  const scrollRef = useRef(null)

  const scrollGallery = (direction) => {
    if (!scrollRef.current) return

    scrollRef.current.scrollBy({
      left: direction * 420,
      behavior: 'smooth',
    })
  }

  return (
    <div className="gallery-category-section">
      <div className="gallery-category-heading">
        <div>
          <span className="micro-label">PHOTO ARCHIVE</span>
          <h3>{category.name}</h3>
        </div>

        <span className="photo-count">
          {String(category.photos.length).padStart(2, '0')} / PHOTOS
        </span>
      </div>

      <div className="gallery-carousel">
        <button
          className="gallery-scroll-btn gallery-scroll-left"
          onClick={() => scrollGallery(-1)}
          aria-label="Scroll photos left"
        >
          <FaChevronLeft />
        </button>

        <div className="gallery-track" ref={scrollRef}>
          {category.photos.map((photo, index) => (
            <button
              className="gallery-item"
              key={photo.id}
              onClick={() =>
                onPhotoClick(category.photos, index, category.name)
              }
              aria-label={`Open ${category.name} photo ${index + 1}`}
            >
              <img
                src={photo.src}
                alt={`Swikrit Neupane ${category.name} photo ${index + 1}`}
                loading="lazy"
              />

              <span className="gallery-index">
                {String(index + 1).padStart(2, '0')}
              </span>
            </button>
          ))}
        </div>

        <button
          className="gallery-scroll-btn gallery-scroll-right"
          onClick={() => scrollGallery(1)}
          aria-label="Scroll photos right"
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  )
}

function TournamentPage({ tournament, onBack, onPhotoClick }) {
  const photos = tournamentPhotos[tournament.folder] || []

  return (
    <main className="tournament-page">
      <div className="tournament-topline">
        <span>SWIKRIT NEUPANE / TOURNAMENT ARCHIVE</span>
        <span>{tournament.year} / NEPAL</span>
      </div>

      <button className="tournament-back" onClick={onBack}>
        <FaChevronLeft /> BACK TO PORTFOLIO
      </button>

      <div className="tournament-heading">
        <span className="section-kicker">
          <span>{tournament.number}</span> TOURNAMENT ARCHIVE
        </span>

        <h1>{tournament.event}</h1>

        <p>{tournament.location}</p>

        <div className="tournament-result">
          <span>RESULT / REPRESENTATION</span>
          <strong>{tournament.result}</strong>
          <small>{tournament.detail}</small>
        </div>
      </div>

      <div className="tournament-photo-heading">
        <h2>EVERY MOMENT.</h2>
        <span>{String(photos.length).padStart(2, '0')} PHOTOGRAPHS</span>
      </div>

      <div className="tournament-photo-grid">
        {photos.map((photo, index) => (
          <button
            className="tournament-photo"
            key={photo.id}
            onClick={() =>
              onPhotoClick(photos, index, tournament.event)
            }
            aria-label={`Open tournament photo ${index + 1}`}
          >
            <img
              src={photo.src}
              alt={`${tournament.event} photo ${index + 1}`}
              loading="lazy"
            />

            <span>{String(index + 1).padStart(2, '0')}</span>
          </button>
        ))}
      </div>

      <div className="tournament-bottom">
        <span>SWIKRIT NEUPANE · NEPAL</span>
        <button onClick={onBack}>BACK TO MAIN PORTFOLIO ↑</button>
      </div>
    </main>
  )
}

function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [lightboxPhotos, setLightboxPhotos] = useState([])
  const [lightboxTitle, setLightboxTitle] = useState('')
  const [activeTournament, setActiveTournament] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeRanking, setActiveRanking] = useState('world')

  const openPhoto = (photos, index, title) => {
    setLightboxPhotos(photos)
    setSelectedPhoto(index)
    setLightboxTitle(title)
  }

  const closePhoto = () => setSelectedPhoto(null)

  const showPrevious = () => {
    if (!lightboxPhotos.length) return

    setSelectedPhoto((current) =>
      current === 0 ? lightboxPhotos.length - 1 : current - 1
    )
  }

  const showNext = () => {
    if (!lightboxPhotos.length) return

    setSelectedPhoto((current) =>
      current === lightboxPhotos.length - 1 ? 0 : current + 1
    )
  }

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closePhoto()
      if (selectedPhoto !== null && event.key === 'ArrowLeft') {
        showPrevious()
      }
      if (selectedPhoto !== null && event.key === 'ArrowRight') {
        showNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    document.body.style.overflow =
      selectedPhoto !== null ? 'hidden' : ''

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedPhoto, lightboxPhotos])

  const closeMenu = () => setMenuOpen(false)

  const openTournament = (item) => {
    setActiveTournament(item)
    closeMenu()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const backToPortfolio = () => {
    setActiveTournament(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (activeTournament) {
    return (
      <div className="website">
        <nav className="navbar">
          <button className="logo logo-button" onClick={backToPortfolio}>
            S<span>N</span><i>.</i>
          </button>

          <button className="tournament-nav-back" onClick={backToPortfolio}>
            MAIN PORTFOLIO <FaArrowRight />
          </button>
        </nav>

        <TournamentPage
          tournament={activeTournament}
          onBack={backToPortfolio}
          onPhotoClick={openPhoto}
        />

        {selectedPhoto !== null && (
          <div className="lightbox" onClick={closePhoto}>
            <div className="lightbox-top">
              <span>SWIKRIT NEUPANE / {lightboxTitle}</span>

              <button
                className="lightbox-close"
                onClick={closePhoto}
                aria-label="Close photo"
              >
                <FaTimes />
              </button>
            </div>

            <button
              className="lightbox-arrow previous"
              onClick={(e) => {
                e.stopPropagation()
                showPrevious()
              }}
              aria-label="Previous photo"
            >
              <FaChevronLeft />
            </button>

            <img
              src={lightboxPhotos[selectedPhoto]?.src}
              alt={`${lightboxTitle} photo ${selectedPhoto + 1}`}
              onClick={(e) => e.stopPropagation()}
            />

            <button
              className="lightbox-arrow next"
              onClick={(e) => {
                e.stopPropagation()
                showNext()
              }}
              aria-label="Next photo"
            >
              <FaChevronRight />
            </button>

            <span className="lightbox-counter">
              {String(selectedPhoto + 1).padStart(2, '0')}
              {' / '}
              {String(lightboxPhotos.length).padStart(2, '0')}
            </span>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="website">
      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          S<span>N</span><i>.</i>
        </a>

        <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          <a href="#home" onClick={closeMenu}>HOME</a>
          <a href="#about" onClick={closeMenu}>THE ATHLETE</a>
          <a href="#achievements" onClick={closeMenu}>CAREER</a>
          <a href="#gallery" onClick={closeMenu}>GALLERY</a>
        </div>

        <a href="#contact" className="nav-contact" onClick={closeMenu}>
          LET’S TALK <FaArrowRight />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      <main>
        <section className="hero" id="home">
          <img
            className="hero-background"
            src="/images/swikrit-hero.jpg"
            alt=""
          />

          <div className="hero-shade" />

          <div className="hero-topline">
            <span>NEPAL / PARA TABLE TENNIS</span>
            <span>ATHLETE PROFILE — 2026</span>
          </div>

          <div className="hero-content">
            <span className="eyebrow">
              <span className="eyebrow-line" />
              NEPALI PARA TABLE TENNIS ATHLETE
            </span>

            <h1>
              SWIKRIT<br />
              <span>NEUPANE</span>
            </h1>

            <div className="hero-bottom">
              <p>
                Driven by purpose.<br />
                Competing beyond limits.
              </p>

              <a href="#achievements" className="hero-cta">
                DISCOVER THE JOURNEY
                <span><FaArrowRight /></span>
              </a>
            </div>
          </div>

          <div className="hero-side-note">
            REPRESENTING NEPAL ON THE WORLD STAGE
          </div>

          <a href="#about" className="scroll-cue">
            <span /> SCROLL TO EXPLORE
          </a>

          <div className="hero-number">
            01 <span>— 05</span>
          </div>
        </section>

        <section className="ticker">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, index) => (
              <div className="ticker-group" key={index}>
                <span>NEPAL</span>
                <i>✳</i>
                <span>PARA TABLE TENNIS</span>
                <i>✳</i>
                <span>ASIAN YOUTH PARA GAMES SILVER</span>
                <i>✳</i>
                <span>GUWAHATI GOLD</span>
                <i>✳</i>
              </div>
            ))}
          </div>
        </section>

        <section className="intro-section section-shell" id="about">
          <div className="section-kicker">
            <span>01</span> THE ATHLETE
          </div>

          <div className="intro-layout">
            <h2>
              MORE THAN<br />
              <em>A GAME.</em>
            </h2>

            <div className="intro-copy">
              <p className="intro-lead">
                A journey built on discipline, resilience and the belief that
                every point is an opportunity.
              </p>

              <p>
                I am Swikrit Neupane, a Nepali para table tennis athlete and a
                proud member of the National Para Table Tennis Association of
                Nepal and the National Paralympic Committee of Nepal (NPC
                Nepal), representing my country on the international stage.
                My journey is built on dedication, discipline and the passion
                to compete at the highest level.
              </p>

              <p>
                Through every competition, I aim to represent my country with
                pride and inspire others through sport.
              </p>

              <a href="#contact" className="underlined-link">
                CONNECT WITH SWIKRIT <FaArrowRight />
              </a>
            </div>
          </div>

          <div className="intro-bottomline">
            <span>BASED IN NEPAL</span>
            <span>FOCUSED ON THE NEXT POINT</span>
          </div>
        </section>

        <section className="stats-section">
          <div className="stats-heading">
            <span className="section-kicker">
              <span>02</span> ON THE RECORD
            </span>

            <p>
              THE NUMBERS<br />
              BEHIND THE JOURNEY
            </p>
          </div>

          <div className="stats-grid">
            <div className="stat-block">
              <strong>#66</strong>
              <span>WORLD RANKING</span>
              <small>PARA TABLE TENNIS</small>
            </div>

            <div className="stat-block">
              <strong>#22</strong>
              <span>U-23 WORLD RANKING</span>
              <small>PARA TABLE TENNIS</small>
            </div>

            <div className="stat-block">
              <strong>01</strong>
              <span>INTERNATIONAL SILVER</span>
              <small>DUBAI · 2025</small>
            </div>

            <div className="stat-block">
              <strong>01</strong>
              <span>INTERNATIONAL GOLD</span>
              <small>GUWAHATI · 2026</small>
            </div>
          </div>
  
      </section>
          <section className="ranking-feature">
          <div className="ranking-visual">
    <img
      src={
        activeRanking === 'world'
          ? '/images/world-ranking.jpg'
          : '/images/world-ranking2.jpg'
      }
      alt={
        activeRanking === 'world'
          ? 'Swikrit Neupane world ranking record'
          : 'Swikrit Neupane under 23 world ranking record'
      }
      loading="lazy"
    />

    <span className="image-corner-label">
      {activeRanking === 'world'
        ? 'WORLD RANKING / CLASS 7'
        : 'U-23 WORLD RANKING'}
    </span>
  </div>

  <div className="ranking-text">
    <span className="section-kicker">
      <span>03</span> RANKED ON THE WORLD STAGE
    </span>

    <div className="ranking-big">
      {activeRanking === 'world' ? '66' : '22'}
      <span>.</span>
    </div>

    <h2>
      {activeRanking === 'world' ? (
        <>WORLD<br />RANKING</>
      ) : (
        <>U-23<br />RANKING</>
      )}
    </h2>

    <p>
      Every tournament is another step forward. A record of hard
      work, consistency and representing Nepal in para table tennis.
    </p>

    <div className="ranking-sub">
      <button
        type="button"
        onClick={() => setActiveRanking('u23')}
        className={activeRanking === 'u23' ? 'active' : ''}
      >
        <img
          src="/images/world-ranking2.jpg"
          alt="U23 ranking record"
        />
        <div>
          <strong>#22</strong>
          <span>U-23 WORLD RANKING</span>
        </div>
      </button>

      <button
        type="button"
        onClick={() => setActiveRanking('world')}
        className={activeRanking === 'world' ? 'active' : ''}
      >
        <div>
          <strong>#66</strong>
          <span>WORLD RANKING</span>
        </div>
      </button>
    </div>
  </div>
</section>

        <section className="career-section section-shell" id="achievements">
          <div className="career-heading">
            <div>
              <span className="section-kicker">
                <span>04</span> THE CAREER
              </span>

              <h2>
                MADE ON<br />
                <em>THE TABLE.</em>
              </h2>
            </div>

            <p>
              From international podium moments to representing Nepal among
              Asia’s best — each chapter is part of the journey.
            </p>
          </div>

          <div className="achievement-list">
            {achievements.map((item) => (
              <button
                className="achievement-row achievement-clickable"
                key={item.number}
                onClick={() => openTournament(item)}
                aria-label={`View ${item.event} photos`}
              >
                <div className="achievement-number">
                  {item.number}<span> / {item.year}</span>
                </div>

                <div className="achievement-photo">
                  <img src={item.image} alt={item.event} loading="lazy" />
                </div>

                <div className="achievement-info">
                  <span className="achievement-location">
                    {item.location}
                  </span>

                  <h3>{item.event}</h3>
                  <p>{item.detail}</p>
                </div>

                <div className="achievement-result">
                  <span>RESULT</span>
                  <strong>{item.result}</strong>
                </div>

                <div className="achievement-arrow">
                  <FaArrowRight />
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="national-section">
          <div className="national-inner">
            <div className="national-heading">
              <span className="section-kicker">
                <span>05</span> FROM THE NATIONAL CIRCUIT
              </span>

              <h2>
                PROUD TO<br />
                <em>REPRESENT.</em>
              </h2>
            </div>

            <div className="national-records">
              <div>
                <strong>03</strong>
                <span>NATIONAL GAMES<br />SILVER MEDALS</span>
              </div>

              <div>
                <strong>01</strong>
                <span>NATIONAL GAMES<br />BRONZE MEDAL</span>
              </div>

              <div>
                <strong>02ND</strong>
                <span>NATIONAL PARA<br />TABLE TENNIS</span>
              </div>
            </div>
          </div>
        </section>

        <section className="gallery-section section-shell" id="gallery">
          <div className="gallery-heading">
            <div>
              <span className="section-kicker">
                <span>06</span> THE ARCHIVE
              </span>

              <h2>
                STORIES IN<br />
                <em>EVERY FRAME.</em>
              </h2>
            </div>

            <p>
              Competition days, training moments and the people who are part
              of the journey.
            </p>
          </div>

          <div className="gallery-sections">
            {galleryCategories.map((category) => (
              <GalleryRow
                key={category.name}
                category={category}
                onPhotoClick={openPhoto}
              />
            ))}
          </div>
        </section>

        <section className="investment-section section-shell">
          <div className="investment-heading">
            <span className="section-kicker">
              <span>07</span> THE NEXT CHAPTER
            </span>

            <h2>
              WHY I NEED<br />
              <em>INVESTMENT.</em>
            </h2>
          </div>

          <div className="investment-copy">
            <h3>Investing in My Journey. Representing My Nation.</h3>

            <p>
              I am Swikrit Neupane, a Nepali para table tennis athlete with a
              dream of representing Nepal at the highest level, including the
              Paralympic Games. To turn this dream into reality, I need support
              for international training, tournament participation, travel,
              accommodation and professional preparation. Every investment in
              my journey helps me gain valuable international experience,
              improve my performance and proudly carry Nepal's flag onto the
              world stage.
            </p>

            <a href="#contact" className="underlined-link">
              SUPPORT MY JOURNEY <FaArrowRight />
            </a>
          </div>
        </section>

        {selectedPhoto !== null && (
          <div className="lightbox" onClick={closePhoto}>
            <div className="lightbox-top">
              <span>SWIKRIT NEUPANE / {lightboxTitle}</span>

              <button
                className="lightbox-close"
                onClick={closePhoto}
                aria-label="Close photo"
              >
                <FaTimes />
              </button>
            </div>

            <button
              className="lightbox-arrow previous"
              onClick={(e) => {
                e.stopPropagation()
                showPrevious()
              }}
              aria-label="Previous photo"
            >
              <FaChevronLeft />
            </button>

            <img
              src={lightboxPhotos[selectedPhoto]?.src}
              alt={`${lightboxTitle} photo ${selectedPhoto + 1}`}
              onClick={(e) => e.stopPropagation()}
            />

            <button
              className="lightbox-arrow next"
              onClick={(e) => {
                e.stopPropagation()
                showNext()
              }}
              aria-label="Next photo"
            >
              <FaChevronRight />
            </button>

            <span className="lightbox-counter">
              {String(selectedPhoto + 1).padStart(2, '0')}
              {' / '}
              {String(lightboxPhotos.length).padStart(2, '0')}
            </span>
          </div>
        )}

        <footer className="footer" id="contact">
          <div className="footer-topline">
            <span>NEUPANE / SWIKRIT</span>
            <span>NEPAL — INTERNATIONAL</span>
          </div>

          <div className="footer-main">
            <div className="footer-copy">
              <span className="section-kicker">FOR THE NEXT CHAPTER</span>

              <h2>
                LET’S MAKE<br />
                <em>IT HAPPEN.</em>
              </h2>

              <p>
                For collaborations, sporting opportunities and professional
                enquiries.
              </p>
            </div>

            <div className="contact-panel">
              <span className="contact-panel-label">GET IN TOUCH</span>

              <a
                href="https://wa.me/9779827025585"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp /> WHATSAPP <FaArrowRight />
              </a>

              <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=neupaneswikrit100@gmail.com"
                        target="_blank"
                  rel="noopener noreferrer"
                >
                <FaEnvelope /> EMAIL <FaArrowRight />
              </a>

              <a
                href="https://www.facebook.com/share/1M3CmDbBYE/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF /> FACEBOOK <FaArrowRight />
              </a>

              <a
                href="https://www.instagram.com/swikrit_n/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram /> INSTAGRAM <FaArrowRight />
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>SWIKRIT NEUPANE · NEPAL</span>
            <span>© 2026 ALL RIGHTS RESERVED</span>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App