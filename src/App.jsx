
import { useRef, useState } from 'react'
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
} from 'react-icons/fa'

// INTERNATIONAL ACHIEVEMENTS
const achievements = [
  {
    number: '01',
    year: '2025',
    event: 'Asian Youth Para Games',
    location: 'Dubai, UAE',
    result: 'SILVER MEDAL',
    detail: 'U23 Men’s Singles · Class 6–7',
    image: '/images/dubai.jpg',
  },
  {
    number: '02',
    year: '2026',
    event: '5th Asian Para Games',
    location: 'Aichi-Nagoya, Japan',
    result: 'TEAM NEPAL',
    detail: 'Represented Nepal · Para Table Tennis',
    image: '/images/japan.jpg',
  },
  {
    number: '03',
    year: '2026',
    event: '3rd North East Para Sports Meet',
    location: 'Guwahati, India',
    result: 'GOLD MEDAL',
    detail: 'Para Table Tennis Singles · Class 6–8',
    image: '/images/guwahati.jpg',
  },
]

// ALL 73 GALLERY PHOTOS
const galleryPhotos = Array.from({ length: 73 }, (_, index) => ({
  id: index + 1,
  src: `/images/gallery/photo- (${index + 1}).jpeg`,
}))

// PHOTO CATEGORIES
const coachPhotoIds = [3, 5, 19, 27, 41, 58, 59, 60, 61]
const mediaPhotoIds = [42, 45, 46, 47, 48, 49, 50, 55, 62, 64, 65, 66]

const galleryCategories = [
  {
    name: 'MYSELF',
    photos: galleryPhotos.filter(
      (photo) =>
        !coachPhotoIds.includes(photo.id) &&
        !mediaPhotoIds.includes(photo.id)
    ),
  },
  {
    name: 'COACH',
    photos: galleryPhotos.filter((photo) =>
      coachPhotoIds.includes(photo.id)
    ),
  },
  {
    name: 'MEDIA COVERAGE',
    photos: galleryPhotos.filter((photo) =>
      mediaPhotoIds.includes(photo.id)
    ),
  },
]

// HORIZONTAL PHOTO ROW
function GalleryRow({ category, onPhotoClick }) {
  const scrollRef = useRef(null)

  const scrollGallery = (direction) => {
    if (!scrollRef.current) return

    scrollRef.current.scrollBy({
      left: direction * 350,
      behavior: 'smooth',
    })
  }

  return (
    <div className="gallery-category-section">
      <div className="gallery-category-heading">
        <h3>{category.name}</h3>

        <span>{category.photos.length} PHOTOS</span>
      </div>

      <div className="gallery-carousel">
        <button
          className="gallery-scroll-btn gallery-scroll-left"
          onClick={() => scrollGallery(-1)}
          aria-label={`Scroll ${category.name} photos left`}
        >
          <FaChevronLeft />
        </button>

        <div className="gallery-track" ref={scrollRef}>
          {category.photos.map((photo) => (
            <button
              className="gallery-item"
              key={photo.id}
              onClick={() => onPhotoClick(photo.id, category.name)}
              aria-label={`Open photo ${photo.id}`}
            >
              <img
                src={photo.src}
                alt={`Swikrit Neupane ${photo.id}`}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.parentElement.style.display = 'none'
                }}
              />
            </button>
          ))}
        </div>

        <button
          className="gallery-scroll-btn gallery-scroll-right"
          onClick={() => scrollGallery(1)}
          aria-label={`Scroll ${category.name} photos right`}
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  )
}

function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('MYSELF')

  const activeCategory = galleryCategories.find(
    (category) => category.name === selectedCategory
  )

  const activePhotos = activeCategory?.photos || []

  const showPrevious = () => {
    if (activePhotos.length === 0) return

    const currentIndex = activePhotos.findIndex(
      (photo) => photo.id === selectedPhoto
    )

    const previousIndex =
      currentIndex <= 0 ? activePhotos.length - 1 : currentIndex - 1

    setSelectedPhoto(activePhotos[previousIndex].id)
  }

  const showNext = () => {
    if (activePhotos.length === 0) return

    const currentIndex = activePhotos.findIndex(
      (photo) => photo.id === selectedPhoto
    )

    const nextIndex =
      currentIndex >= activePhotos.length - 1 ? 0 : currentIndex + 1

    setSelectedPhoto(activePhotos[nextIndex].id)
  }

  return (
    <div className="website">

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">
          SN<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">HOME</a>
          <a href="#about">ABOUT</a>
          <a href="#achievements">ACHIEVEMENTS</a>
          <a href="#gallery">GALLERY</a>
        </div>

        <a href="#contact" className="nav-contact">
          LET'S CONNECT <FaArrowRight />
        </a>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">
            NEPALI PARA TABLE TENNIS ATHLETE
          </span>

          <h1>
            NEUPANE
            <br />
            <span>SWIKRIT</span>
          </h1>

          <p className="hero-description">
            Representing Nepal on the international stage.
            A journey shaped by dedication, discipline and
            the passion to compete.
          </p>

          <div className="hero-actions">
            <a href="#achievements" className="primary-btn">
              EXPLORE MY JOURNEY <FaArrowRight />
            </a>

            <a href="#about" className="text-btn">
              ABOUT ME
            </a>
          </div>

          <div className="hero-meta">
            <span>BASED IN NEPAL</span>
            <span>PARA TABLE TENNIS</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-photo">
            <img
              src="/images/swikrit-hero.jpg"
              alt="Swikrit Neupane"
            />
          </div>

          <div className="hero-photo-label">
            <span>ATHLETE</span>
            <strong>SWIKRIT NEUPANE</strong>
          </div>

          <div className="hero-decoration">SN.</div>
        </div>
      </section>

      {/* QUICK HIGHLIGHTS */}
      <section className="highlights">
        <div className="highlight-item">
          <strong>SILVER</strong>
          <span>ASIAN YOUTH PARA GAMES 2025</span>
        </div>

        <div className="highlight-item">
          <strong>2026</strong>
          <span>ASIAN PARA GAMES</span>
        </div>

        <div className="highlight-item">
          <strong>GOLD</strong>
          <span>GUWAHATI 2026</span>
        </div>

        <div className="highlight-item">
          <strong>#66</strong>
          <span>WORLD RANKING*</span>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about section" id="about">
        <div className="section-heading">
          <span className="eyebrow">01 / ABOUT THE ATHLETE</span>
          <h2>
            A Journey Beyond
            <br />
            <span>Limits.</span>
          </h2>
        </div>

        <div className="about-content">
          <p>
            I am Swikrit Neupane, a Nepali para table tennis athlete and a proud member of the National Para Table Tennis Association of Nepal and the National Paralympic Committee of Nepal (NPC Nepal), representing my country on the international stage. My journey is built on dedication, discipline and the passion to compete at the highest level.
          </p>

          <p>
            Through every competition, I aim to represent my
            country with pride and inspire others through sport.
          </p>

          <a href="#contact" className="text-btn">
            GET IN TOUCH <FaArrowRight />
          </a>
        </div>
      </section>

      {/* WORLD RANKING */}
      <section className="ranking-section">
        <div className="ranking-image">
          <img
            src="/images/world-ranking.jpg"
            alt="Swikrit Neupane World Ranking"
          />
        </div>

        <div className="ranking-content">
          <span className="eyebrow">WORLD RANKING</span>
          <h2>#66<span>.</span></h2>
          <p>SWIKRIT NEUPANE</p>
          <span className="ranking-caption">
            PARA TABLE TENNIS · CLASS-7
          </span>
        </div>
      </section>

      {/* WORLD RANKING U-23 */}
      <section className="ranking-section">
        <div className="ranking-image">
          <img
            src="/images/world-ranking2.jpg"
            alt="Swikrit Neupane Under 23 World Ranking"
          />
        </div>

        <div className="ranking-content">
          <span className="eyebrow">WORLD RANKING U-23</span>
          <h2>#22<span>.</span></h2>
          <p>SWIKRIT NEUPANE</p>
          <span className="ranking-caption">
            PARA TABLE TENNIS · CLASS-7
          </span>
        </div>
      </section>

      {/* INTERNATIONAL ACHIEVEMENTS */}
      <section
        className="achievements section"
        id="achievements"
      >
        <div className="section-heading">
          <span className="eyebrow">
            02 / INTERNATIONAL CAREER
          </span>

          <h2>
            Beyond <span>Borders.</span>
          </h2>

          <p>
            Representing Nepal and making memories on the
            international sporting stage.
          </p>
        </div>

        <div className="achievement-grid">
          {achievements.map((item) => (
            <article
              className="achievement-card"
              key={item.number}
            >
              <div className="achievement-image">
                <img src={item.image} alt={item.event} />
                <span>{item.year}</span>
              </div>

              <div className="achievement-body">
                <span className="achievement-location">
                  {item.location}
                </span>

                <h3>{item.event}</h3>

                <p>{item.detail}</p>

                <div className="achievement-footer">
                  <strong>{item.result}</strong>
                  <span>{item.number}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* NATIONAL RECORD */}
      <section className="national section" id="journey">
        <div className="section-heading">
          <span className="eyebrow">03 / NATIONAL RECORD</span>

          <h2>
            National <span>Glory.</span>
          </h2>

          <p>
            Achievements earned while representing my country
            at national competitions.
          </p>
        </div>

        <div className="national-grid">
          <div className="national-card">
            <strong>03</strong>
            <span>NATIONAL GAMES SILVER MEDALS</span>
          </div>

          <div className="national-card">
            <strong>01</strong>
            <span>NATIONAL GAMES BRONZE MEDAL</span>
          </div>

          <div className="national-card">
            <strong>02ND</strong>
            <span>NATIONAL PARA TABLE TENNIS</span>
          </div>
        </div>
      </section>

      {/* PHOTO GALLERY */}
      <section className="gallery section" id="gallery">
        <div className="section-heading">
          <span className="eyebrow">04 / PHOTO GALLERY</span>

          <h2>
            Moments in <span>Frames.</span>
          </h2>

          <p>
            A collection of moments from my sporting journey.
          </p>
        </div>

        {/* MYSELF, COACH AND MEDIA COVERAGE */}
        <div className="gallery-sections">
          {galleryCategories.map((category) => (
            <GalleryRow
              key={category.name}
              category={category}
              onPhotoClick={(photoId, categoryName) => {
                setSelectedPhoto(photoId)
                setSelectedCategory(categoryName)
              }}
            />
          ))}
        </div>
      </section>

      {/* PHOTO LIGHTBOX */}
      {selectedPhoto !== null && (
        <div
          className="lightbox"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close photo"
          >
            <FaTimes />
          </button>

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
            src={`/images/gallery/photo- (${selectedPhoto}).jpeg`}
            alt={`Swikrit Neupane ${selectedPhoto}`}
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
        </div>
      )}

      {/* CONTACT SECTION */}
      <footer className="footer" id="contact">
        <div className="footer-main">
          <div>
            <span className="eyebrow">05 / LET'S CONNECT</span>

            <h2>
              Let's Make
              <br />
              <span>Connections.</span>
            </h2>

            <p>
              For collaborations, sporting opportunities
              and professional enquiries.
            </p>
          </div>

          <div className="contact-links">
            <a
              href="https://wa.me/9779827025585"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp /> WHATSAPP
            </a>

            <a href="mailto:neupaneswikrit100@gmail.com">
              <FaEnvelope /> EMAIL
            </a>

            <a
              href="https://www.facebook.com/share/1M3CmDbBYE/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF /> FACEBOOK
            </a>

            <a
              href="https://www.instagram.com/swikrit_n/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram /> INSTAGRAM
            </a>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="footer-bottom">
          <span>SWIKRIT NEUPANE · NEPAL</span>
          <span>© 2026 ALL RIGHTS RESERVED</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>

    </div>
  )
}

export default App
