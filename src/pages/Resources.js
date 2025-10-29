import RemoteImage from '../components/RemoteImage'
import { buildUnsplashSrcs } from '../utils/unsplash'

const RES_BASE = 'https://images.unsplash.com/photo-1519682337058-a94d519337bc'
const { src: resSrc, srcSet: resSet } = buildUnsplashSrcs(RES_BASE)

export default function Resources() {
  const resources = [
    { name: 'World Health Organization (WHO)', url: 'https://www.who.int', desc: 'Global public health guidance, disease outbreaks, and health topics.' },
    { name: 'Centers for Disease Control and Prevention (CDC)', url: 'https://www.cdc.gov', desc: 'U.S. public health information, prevention guidelines, and data.' },
    { name: 'National Institutes of Health (NIH)', url: 'https://www.nih.gov', desc: 'Biomedical research, clinical studies, and science-based health news.' },
    { name: 'MedlinePlus', url: 'https://medlineplus.gov', desc: 'Consumer health information from the U.S. National Library of Medicine.' },
    { name: 'Mayo Clinic Patient Care & Health Info', url: 'https://www.mayoclinic.org/patient-care-and-health-information', desc: 'Patient-centered overviews, symptoms, and treatment options.' },
  ]

  return (
    <section className="stack">
      <figure className="banner">
        <RemoteImage
          src={resSrc}
          srcSet={resSet}
          sizes="(min-width: 1100px) 1100px, 100vw"
          fallback="https://placehold.co/1400x600?text=Resources+Banner"
          alt="Health resources such as books and a laptop"
          loading="lazy"
          decoding="async"
        />
      </figure>

      <p className="tag">Learn more</p>
      <h1 className="text-accent-2">Health Resources</h1>
      <p className="muted">
        Explore reputable sources for general health information. Always consult your
        clinician for guidance specific to you.
      </p>

      <div className="grid-2">
        {resources.map((r) => (
          <article key={r.url} className="card">
            <h3 className="text-accent">{r.name}</h3>
            <p>{r.desc}</p>
            <p><a className="btn small" href={r.url} target="_blank" rel="noreferrer">Visit site</a></p>
          </article>
        ))}
      </div>
    </section>
  )
}
