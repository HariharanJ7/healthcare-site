import { Link } from 'react-router-dom'
import RemoteImage from '../components/RemoteImage'
import { buildUnsplashSrcs } from '../utils/unsplash'

// Attractive, welcoming team image
const HOME_BASE = 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528'
const { src: homeSrc, srcSet: homeSet } = buildUnsplashSrcs(HOME_BASE)

// Feature images
const PRIMARY_CARE_BASE = 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56'
const SPECIALTY_CARE_BASE = 'https://images.unsplash.com/photo-1582750433449-648ed127bb54'
const VIRTUAL_CARE_BASE = 'https://images.unsplash.com/photo-1584432810601-6c7f27d2362b'

// Promise section background
const PROMISE_BG_BASE = 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133'

const { src: primaryCareSrc, srcSet: primaryCareSet } = buildUnsplashSrcs(PRIMARY_CARE_BASE)
const { src: specialtyCareSrc, srcSet: specialtyCareSet } = buildUnsplashSrcs(SPECIALTY_CARE_BASE)
const { src: virtualCareSrc, srcSet: virtualCareSet } = buildUnsplashSrcs(VIRTUAL_CARE_BASE)
const { src: promiseBgSrc, srcSet: promiseBgSet } = buildUnsplashSrcs(PROMISE_BG_BASE)

export default function Home() {
  return (
    <section>
      <figure className="hero">
        <RemoteImage
          className="hero-img"
          src={homeSrc}
          srcSet={homeSet}
          sizes="(min-width: 1100px) 1100px, 100vw"
          fallback="https://placehold.co/1600x520?text=Healthcare+Hero"
          alt="Welcoming healthcare team supporting a patient"
          loading="eager"
          decoding="async"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="tag">Your health, our priority</p>
          <h1 className="text-gradient">Compassionate Care. Trusted Expertise.</h1>
          <p>
            Evergreen Health delivers comprehensive primary and specialty care, preventive
            services, and health education for individuals and families.
          </p>
          <div className="button-row">
            <Link className="btn primary" to="/contact">Book an Appointment</Link>
            <Link className="btn" to="/resources">Explore Resources</Link>
          </div>
        </div>
      </figure>

      <div className="grid-3 features">
        <div className="card">
          <div className="feature-image">
            <RemoteImage
              src={primaryCareSrc}
              srcSet={primaryCareSet}
              sizes="(max-width: 768px) 100vw, 300px"
              fallback="https://placehold.co/300x200?text=Primary+Care"
              alt="Doctor conducting patient checkup"
              loading="lazy"
              decoding="async"
            />
          </div>
          <h3 className="text-accent">Primary & Preventive Care</h3>
          <p>Annual checkups, vaccinations, screenings, and lifestyle guidance to help you stay well.</p>
        </div>
        
        <div className="card">
          <div className="feature-image">
            <RemoteImage
              src={specialtyCareSrc}
              srcSet={specialtyCareSet}
              sizes="(max-width: 768px) 100vw, 300px"
              fallback="https://placehold.co/300x200?text=Specialty+Care"
              alt="Medical specialists in consultation"
              loading="lazy"
              decoding="async"
            />
          </div>
          <h3 className="text-accent-2">Specialty Services</h3>
          <p>Coordinated access to cardiology, women's health, behavioral health, and more.</p>
        </div>
        
        <div className="card">
          <div className="feature-image">
            <RemoteImage
              src={virtualCareSrc}
              srcSet={virtualCareSet}
              sizes="(max-width: 768px) 100vw, 300px"
              fallback="https://placehold.co/300x200?text=Virtual+Care"
              alt="Healthcare professional providing virtual consultation"
              loading="lazy"
              decoding="async"
            />
          </div>
          <h3 style={{ color: 'var(--brand-3)' }}>Same-Day & Virtual Visits</h3>
          <p>Convenient access for urgent concerns and follow-ups via secure telehealth.</p>
        </div>
      </div>

      <div className="promise-section">
        <div className="promise-bg">
          <RemoteImage
            src={promiseBgSrc}
            srcSet={promiseBgSet}
            sizes="100vw"
            fallback="https://placehold.co/1200x600?text=Healthcare+Promise"
            alt="Modern medical facility with caring healthcare team"
            loading="lazy"
            decoding="async"
          />
          <div className="promise-overlay" />
        </div>
        
        <div className="promise-content card">
          <h2 className="text-gradient">Our Promise to You</h2>
          <div className="promise-details">
            <p className="promise-main">
              We partner with you to make informed decisions based on the best available evidence,
              your values, and your goals.
            </p>
            
            <div className="promise-pillars">
              <div className="pillar">
                <h4>🤝 Personalized Partnership</h4>
                <p>Every treatment plan is tailored to your unique needs, preferences, and lifestyle.</p>
              </div>
              
              <div className="pillar">
                <h4>🔬 Evidence-Based Care</h4>
                <p>Our recommendations are grounded in the latest medical research and proven best practices.</p>
              </div>
              
              <div className="pillar">
                <h4>💙 Compassionate Support</h4>
                <p>We listen with empathy and provide care that honors your dignity and respects your choices.</p>
              </div>
              
              <div className="pillar">
                <h4>🎯 Goal-Oriented Results</h4>
                <p>Together, we work toward outcomes that matter most to you and your loved ones.</p>
              </div>
            </div>
            
            <p className="promise-commitment">
              <strong>Our commitment extends beyond treatment—</strong> we're here to educate, empower, 
              and support you on every step of your health journey. From prevention to recovery, 
              we believe that informed patients make the best health decisions.
            </p>
          </div>
          
          <Link className="btn primary" to="/about">Learn About Our Approach</Link>
        </div>
      </div>
    </section>
  )
}
