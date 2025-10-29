import RemoteImage from '../components/RemoteImage'
import { buildUnsplashSrcs } from '../utils/unsplash'

const ABOUT_BASE = 'https://images.unsplash.com/photo-1551076805-e1869033e561'
const { src: aboutSrc, srcSet: aboutSet } = buildUnsplashSrcs(ABOUT_BASE)

// Additional image sources
const COMPASSION_BASE = 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063'  // Changed to a more compassionate healthcare scene
const EVIDENCE_BASE = 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56'
const EQUITY_BASE = 'https://images.unsplash.com/photo-1582750433449-648ed127bb54'
const SAFETY_BASE = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef'

const { src: compassionSrc, srcSet: compassionSet } = buildUnsplashSrcs(COMPASSION_BASE)
const { src: evidenceSrc, srcSet: evidenceSet } = buildUnsplashSrcs(EVIDENCE_BASE)
const { src: equitySrc, srcSet: equitySet } = buildUnsplashSrcs(EQUITY_BASE)
const { src: safetySrc, srcSet: safetySet } = buildUnsplashSrcs(SAFETY_BASE)

export default function About() {
  return (
    <section className="stack">
      <figure className="banner">
        <RemoteImage
          src={aboutSrc}
          srcSet={aboutSet}
          sizes="(min-width: 1100px) 1100px, 100vw"
          fallback="https://placehold.co/1400x600?text=About+Banner"
          alt="Our clinical team collaborating in a hospital setting"
          loading="lazy"
          decoding="async"
        />
      </figure>

      <p className="tag">Who we are</p>
      <h1 className="text-accent">About Evergreen Health</h1>
      <p>
        We are a multidisciplinary medical group focused on accessible, high-quality care.
        Our clinicians practice evidence-based medicine, emphasize prevention, and coordinate
        across specialties so patients receive the right care at the right time.
      </p>

      {/* Key Features Section */}
      <section className="features-grid">
        <h2 className="text-accent-2">Why Choose Evergreen Health</h2>
        <div className="features-container">
          <div className="feature-card">
            <div className="feature-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 7.5V8.5L21 9ZM15 8.5H11V7L15 7.5V8.5ZM5 12C5 10.34 6.34 9 8 9S11 10.34 11 12S9.66 15 8 15S5 13.66 5 12Z" fill="var(--brand-2)"/>
              </svg>
            </div>
            <h3>24/7 Emergency Care</h3>
            <p>Round-the-clock emergency services with experienced medical professionals ready to handle any critical situation.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 3H18V1H16V3H8V1H6V3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V8H19V19Z" fill="var(--brand-2)"/>
              </svg>
            </div>
            <h3>Online Appointments</h3>
            <p>Convenient online booking system allowing you to schedule appointments with specialists at your preferred time.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L13.09 8.26L19 7L17.74 13.09L22 12L15.74 16.91L21 19L13.09 15.74L12 22L10.91 15.74L5 17L6.26 10.91L2 12L8.26 7.09L3 5L10.91 8.26L12 2Z" fill="var(--brand-2)"/>
              </svg>
            </div>
            <h3>Advanced Technology</h3>
            <p>State-of-the-art medical equipment and digital health records for precise diagnosis and seamless care coordination.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 4C18.2 4 20 5.8 20 8C20 10.2 18.2 12 16 12C13.8 12 12 10.2 12 8C12 5.8 13.8 4 16 4ZM16 14C20.4 14 24 15.8 24 18V20H8V18C8 15.8 11.6 14 16 14Z" fill="var(--brand-2)"/>
              </svg>
            </div>
            <h3>Specialized Care Teams</h3>
            <p>Expert specialists across multiple disciplines working together to provide comprehensive, coordinated healthcare.</p>
          </div>
        </div>
      </section>

      {/* Values Section with Images */}
      <section className="values-section">
        <h2 className="text-accent-2">Our Values</h2>
        <div className="values-grid">
          <div className="value-item">
            <div className="value-image">
              <RemoteImage
                src={compassionSrc}
                srcSet={compassionSet}
                sizes="(min-width: 768px) 300px, 100vw"
                fallback="https://placehold.co/300x200?text=Compassion"
                alt="Healthcare provider showing compassionate care and respect to elderly patient"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="value-content">
              <div className="value-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" fill="var(--brand-3)"/>
                </svg>
              </div>
              <h3>Compassion and Respect</h3>
              <p>We treat every patient with dignity, empathy, and understanding, recognizing the trust placed in us during vulnerable moments.</p>
            </div>
          </div>

          <div className="value-item">
            <div className="value-image">
              <RemoteImage
                src={evidenceSrc}
                srcSet={evidenceSet}
                sizes="(min-width: 768px) 300px, 100vw"
                fallback="https://placehold.co/300x200?text=Evidence"
                alt="Medical research and evidence-based practice"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="value-content">
              <div className="value-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 11H7V9H9V11ZM13 7H11V9H13V7ZM15 11H13V13H15V11ZM17 7H15V9H17V7ZM19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V5H19V19Z" fill="var(--brand-3)"/>
                </svg>
              </div>
              <h3>Evidence-Based Practice</h3>
              <p>Our treatments are grounded in the latest medical research and clinical guidelines, ensuring you receive proven, effective care.</p>
            </div>
          </div>

          <div className="value-item">
            <div className="value-image">
              <RemoteImage
                src={equitySrc}
                srcSet={equitySet}
                sizes="(min-width: 768px) 300px, 100vw"
                fallback="https://placehold.co/300x200?text=Equity"
                alt="Diverse community healthcare"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="value-content">
              <div className="value-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 4C18.2 4 20 5.8 20 8S18.2 12 16 12 12 10.2 12 8 13.8 4 16 4ZM8 4C10.2 4 12 5.8 12 8S10.2 12 8 12 4 10.2 4 8 5.8 4 8 4ZM8 14C12.4 14 16 15.8 16 18V20H0V18C0 15.8 3.6 14 8 14ZM16 14C20.4 14 24 15.8 24 18V20H18V18.5C18 16.9 17.1 15.4 15.7 14.3C15.8 14.3 15.9 14 16 14Z" fill="var(--brand-3)"/>
                </svg>
              </div>
              <h3>Health Equity & Community</h3>
              <p>We are committed to eliminating healthcare disparities and building strong partnerships within our diverse community.</p>
            </div>
          </div>

          <div className="value-item">
            <div className="value-image">
              <RemoteImage
                src={safetySrc}
                srcSet={safetySet}
                sizes="(min-width: 768px) 300px, 100vw"
                fallback="https://placehold.co/300x200?text=Safety"
                alt="Healthcare safety and privacy protocols"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="value-content">
              <div className="value-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1ZM10 17L6 13L7.41 11.59L10 14.17L16.59 7.58L18 9L10 17Z" fill="var(--brand-3)"/>
                </svg>
              </div>
              <h3>Safety, Privacy & Transparency</h3>
              <p>We maintain the highest standards of patient safety, protect your privacy, and communicate openly about your care options.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Quality & Safety Section */}
      <section className="quality-safety-section">
        <div className="section-header">
          <div className="header-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1ZM11 7H13V13H11V7ZM11 15H13V17H11V15Z" fill="var(--brand-3)"/>
            </svg>
          </div>
          <h2 className="quality-title">Excellence in Quality & Safety</h2>
          <p className="quality-subtitle">Your health and safety are our top priorities</p>
        </div>

        <div className="quality-grid">
          <div className="quality-card highlight">
            <div className="card-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 7.5V8.5L21 9Z" fill="white"/>
              </svg>
            </div>
            <h3>Continuous Improvement</h3>
            <p>We regularly assess and enhance our processes, protocols, and patient outcomes through systematic quality improvement initiatives.</p>
          </div>

          <div className="quality-card">
            <div className="card-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM9 17L5 13L6.41 11.59L9 14.17L17.59 5.58L19 7L9 17Z" fill="var(--brand-3)"/>
              </svg>
            </div>
            <h3>Clinical Excellence</h3>
            <p>Our medical staff follows current clinical guidelines and evidence-based protocols to ensure optimal patient outcomes.</p>
          </div>

          <div className="quality-card">
            <div className="card-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C17.52 2 22 6.48 22 12S17.52 22 12 22S2 17.52 2 12S6.48 2 12 2ZM11 7V13H17V11H13V7H11Z" fill="var(--brand-3)"/>
              </svg>
            </div>
            <h3>Outcome Measurement</h3>
            <p>We track and analyze key performance indicators and patient satisfaction metrics to maintain high-quality care standards.</p>
          </div>

          <div className="quality-card">
            <div className="card-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM16.5 8H7.5C6.1 8 5 9.1 5 10.5V11.5C5 12.9 6.1 14 7.5 14H16.5C17.9 14 19 12.9 19 11.5V10.5C19 9.1 17.9 8 16.5 8Z" fill="var(--brand-3)"/>
              </svg>
            </div>
            <h3>Patient Partnership</h3>
            <p>We encourage active patient participation in healthcare decisions through shared decision-making and open communication.</p>
          </div>
        </div>

        <div className="quality-stats">
          <div className="stat-item">
            <div className="stat-number">98%</div>
            <div className="stat-label">Patient Satisfaction</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Safety Monitoring</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">100%</div>
            <div className="stat-label">HIPAA Compliance</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">5★</div>
            <div className="stat-label">Quality Rating</div>
          </div>
        </div>
      </section>

      {/* Enhanced Notice */}
      <div className="medical-notice">
        <div className="notice-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM11 7H13V18H11V7ZM11 20H13V22H11V20Z" fill="var(--brand-2)"/>
          </svg>
        </div>
        <div className="notice-content">
          <strong>Important Medical Notice:</strong> 
          The information provided on this website is for general educational purposes only and does not constitute medical advice. 
          For specific health concerns, symptoms, or medical questions, please consult with a licensed healthcare professional or contact our medical team directly.
        </div>
      </div>
    </section>
  )
}
