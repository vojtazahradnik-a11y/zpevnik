import { NavLink } from 'react-router'
import { about } from '../data/about'

export function AboutFooter() {
  return (
    <footer className="side-foot">
      <span>v{__APP_VERSION__}</span>
      <span aria-hidden>·</span>
      <NavLink to="/o-mne" className="link">
        {about.name}
      </NavLink>
    </footer>
  )
}
