import { Link } from 'react-router-dom'

export default function NotFound()
{
    return (
        <main className="container py-5 text-center">
            <h1>Page not found</h1>
            <p>We couldn’t find the page you requested.</p>
            <Link to="/" className="btn btn-main">Go home</Link>
        </main>
    )
}