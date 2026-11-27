import {useState} from 'react'
import {Link, useLocation, useNavigate} from 'react-router-dom'
import api from '../src/api/api.js'

export default function Login()
{
    const navigate = useNavigate()
    const { state } = useLocation()
    const [identifier, setIdentifier] = useState('')
    const [password, setPassword] = useState('')
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState('')

    async function handleSubmit(event)
    {
        event.preventDefault()
        if (submitting) return

        const loginIdentifier = identifier.trim()

        if (!loginIdentifier || !password.trim())
        {
            setError('Enter your username or email and your password.')
            return
        }

        setError('')
        setSubmitting(true)

        try
        {
            const credentials = loginIdentifier.includes('@')
                ? {email: loginIdentifier, password}
                : {username: loginIdentifier, password}

            const pageResponse = await api.post('/api/v1/user/login', credentials)

            localStorage.setItem('token', pageResponse.data.token)
            navigate('/employees')
        }
        catch (err)
        {
            setError(err.response?.data?.message || 'Unable to log in. Please try again.')
        }
        finally
        {
            setSubmitting(false)
        }
    }

    return (
        <main>
            <h1>Login</h1>

            {state?.successMessage && (
                <p className="text-center text-success" role="status">
                    {state.successMessage}
                </p>
            )}

            <div className="row g-3 justify-content-center">
                <div className="col-12 col-md-6 h">
                    <form className="general-form" onSubmit={handleSubmit}>
                        <p>
                            <label className="form-label">
                                Username or email
                                <input
                                    className="form-control"
                                    type={identifier.includes('@') ? 'email' : 'text'}
                                    name="identifier"
                                    autoComplete="username"
                                    value={identifier}
                                    onChange={(event) => setIdentifier(event.target.value)}
                                    required
                                />
                            </label>
                        </p>

                        <p>
                            <label className="form-label">
                                Password
                                <input
                                    className="form-control"
                                    type="password"
                                    name="password"
                                    autoComplete="current-password"
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    required
                                />
                            </label>
                        </p>
                        {error && <p role="alert">{error}</p>}
                        <div className="d-flex gap-2">
                            <button type="submit" className="btn btn-main" disabled={submitting}>
                                {submitting ? 'Logging in…' : 'Log in'}
                            </button>

                            <Link to="/signup" className="btn btn-main">
                                Sign up
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    )
}