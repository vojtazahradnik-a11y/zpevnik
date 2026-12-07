import { Link } from 'react-router'
import { about } from '../data/about'

const initials = about.name
  .split(' ')
  .map((w) => w[0])
  .join('')

export function AboutPage() {
  return (
    <article className="about-page">
      <Link to="/" className="btn back">
        ← Seznam
      </Link>
      <header>
        {about.photo ? (
          <img className="avatar" src={about.photo} alt={about.name} />
        ) : (
          <div className="avatar">{initials}</div>
        )}
        <div>
          <h2>{about.name}</h2>
          <p>{about.intro}</p>
        </div>
      </header>
      {about.sections
        .filter((s) => s.text.trim())
        .map((s) => (
          <section key={s.title}>
            <h3>{s.title}</h3>
            {s.text.trim().split(/\n\s*\n/).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>
        ))}
      <small className="about-version">Zpěvník v{__APP_VERSION__}</small>
    </article>
  )
}
