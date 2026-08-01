import { Link } from 'react-router'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('404 | Bir Mehto')

  return (
    <main className="page-not-found">
      <div className="container">
        <p className="not-found-code" aria-hidden="true">404</p>
        <h1 className="not-found-title">Page not found</h1>
        <p className="not-found-desc">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">Back home</Link>
          <Link to="/projects" className="btn btn-outline">View work</Link>
        </div>
      </div>
    </main>
  )
}
