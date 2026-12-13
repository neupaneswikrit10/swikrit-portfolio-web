
import './App.css'

const achievements = [
  {
    number: '01',
    year: '2025',
    event: 'Asian Youth Para Games',
    location: 'Dubai, UAE',
    result: 'SILVER MEDAL',
    detail: 'U23 Men’s Singles · Class 6–7',
  },
  {
    number: '02',
    year: '2026',
    event: '5th Asian Para Games',
    location: 'Aichi-Nagoya, Japan',
    result: 'TEAM NEPAL',
    detail: 'Represented Nepal · Para Table Tennis',
  },
  {
    number: '03',
    year: '2026',
    event: '3rd North East Para Sports Meet',
    location: 'Guwahati, India',
    result: 'GOLD MEDAL',
    detail: 'Para Table Tennis Singles · Class 6–8',
  },
]

function App() {
  return (
    <div className="website">

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">SN<span>.</span></a>

        <div className="nav-links">
          <a href="#about">ABOUT</a>
          <a href="#achievements">ACHIEVEMENTS</a>
          <a href="#journey">JOURNEY</a>
          <a href="#gallery">GALLERY</a>
        </div>

        <a href="#contact" className="nav-contact">CONTACT ↗</a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-image">
          <img
            src="/images/swikrit-hero.jpg"
            alt="Swikrit Neupane"
          />
          <span className="image-caption">
            ATHLETE · NEPAL
          </span>
        </div>

        <div className="hero-content">
          <p className="tag">INTERNATIONAL PARA TABLE TENNIS ATHLETE</p>

          <h1>
            SWIKRIT
            <br />
            <span>NEUPANE.</span>
          </h1>

          <p className="intro">
            Representing Nepal. Competing beyond limits.
            Building a legacy through sports.
          </p>

          <a href="#about" className="hero-btn">
            EXPLORE MY JOURNEY ↗
          </a>

          <div className="hero-bottom">
            <span>BASED IN NEPAL</span>
            <span>EST. THROUGH DEDICATION</span>
          </div>
        </div>

        <div className="hero-number">01</div>
      </section>

      {/* ABOUT */}
      <section className="about section" id="about">
        <p className="tag">02 / THE ATHLETE</p>
        <h2>More Than<br />An Athlete.</h2>

        <p className="about-text">
          I am Swikrit Neupane, a Nepali para table tennis
          athlete representing Nepal on the international stage.
          My journey is built on dedication, discipline and
          the passion to compete at the highest level.
        </p>

        <p className="about-note">
          MY JOURNEY. MY COUNTRY. MY PURPOSE.
        </p>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="achievements section" id="achievements">
        <p className="tag">03 / INTERNATIONAL CAREER</p>
        <h2>Beyond Borders<span>.</span></h2>

        <div className="achievement-list">
          {achievements.map((item) => (
            <article className="achievement-card" key={item.number}>
              <span className="achievement-number">
                {item.number}
              </span>

              <div className="achievement-info">
                <p>{item.year} · {item.location}</p>
                <h3>{item.event}</h3>
                <span>{item.detail}</span>
              </div>

              <div className="achievement-result">
                {item.result}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* NATIONAL RECORD */}
      <section className="national section" id="journey">
        <p className="tag">04 / NATIONAL RECORD</p>
        <h2>Built at Home.</h2>

        <div className="national-stats">
          <div>
            <strong>03</strong>
            <span>NATIONAL GAMES SILVER</span>
          </div>
          <div>
            <strong>01</strong>
            <span>NATIONAL GAMES BRONZE</span>
          </div>
          <div>
            <strong>02</strong>
            <span>NATIONAL PARA TABLE TENNIS</span>
          </div>
        </div>

        <p className="national-note">
          National achievements and tournament history
          will be updated with verified event details.
        </p>
      </section>

      {/* GALLERY */}
      <section className="gallery section" id="gallery">
        <p className="tag">05 / MOMENTS THAT MATTER</p>
        <h2>The Journey in Frames.</h2>

        <div className="gallery-grid">
          <div className="gallery-item">
            <img src="/images/dubai.jpg" alt="Dubai tournament" />
            <span>DUBAI · 2025</span>
          </div>

          <div className="gallery-item">
            <img src="/images/japan.jpg" alt="Japan tournament" />
            <span>JAPAN · 2026</span>
          </div>

          <div className="gallery-item">
            <img src="/images/guwahati.jpg" alt="Guwahati tournament" />
            <span>GUWAHATI · 2026</span>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact">
        <p className="tag">06 / LET'S CONNECT</p>
        <h2>Every Journey<br />Has a Story.</h2>
        <a
        href="https://wa.me/9779827025585?text=Hello%20Swikrit,%20I%20visited%20your%20portfolio."
        target="_blank"
        rel="noopener noreferrer"
        >
          CONTACT ON WHATSAPP ↗
        </a>

        <div className="footer-bottom">
          <span>SWIKRIT NEUPANE · NEPAL</span>
          <span>© 2026 ALL RIGHTS RESERVED</span>
        </div>
      </footer>

    </div>
  )
}

export default App
