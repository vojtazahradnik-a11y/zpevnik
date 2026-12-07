import { useRef } from 'react'
import { about } from '../data/about'

const initials = about.name
  .split(' ')
  .map((w) => w[0])
  .join('')

export function AboutFooter() {
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <footer className="side-foot">
      <span>v{__APP_VERSION__}</span>
      <span aria-hidden>·</span>
      <button className="link" onClick={() => dialog.current?.showModal()}>
        {about.name}
      </button>

      <dialog
        ref={dialog}
        className="about"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <div className="about-body">
          {about.photo ? (
            <img className="avatar" src={about.photo} alt={about.name} />
          ) : (
            <div className="avatar">{initials}</div>
          )}
          <h2>{about.name}</h2>
          <p>{about.text}</p>
          <small>Zpěvník v{__APP_VERSION__}</small>
          <button className="btn" onClick={() => dialog.current?.close()}>
            Zavřít
          </button>
        </div>
      </dialog>
    </footer>
  )
}
