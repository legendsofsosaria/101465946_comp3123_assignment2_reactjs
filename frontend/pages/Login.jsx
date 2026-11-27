import {useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import api from '../src/api/api.js'

export default function Login()
{
    const navigate = useNavigate()
    const [error, setError] = useState('')

    async function handleSubmit(event)
    {
        event.preventDefault()
        setError('')

        const loginForm = new FormData(event.currentTarget)

        try
        {
            const identifier = loginForm.get('identifier').trim()
            const password = loginForm.get('password')

            const credentials = identifier.includes('@')
                ? {email: identifier, password}
                : {username: identifier, password}

            const pageResponse = await api.post('/api/v1/user/login', credentials)

            localStorage.setItem('token', pageResponse.data.token)
            navigate('/employees')
        }
        catch (err)
        {
            setError(err.response?.data?.message || 'Unable to login. Please try again.')
        }
    }

    return (
        <main>
            <h1>Login</h1>

            <div className="row g-3 justify-content-center">
                <div className="col-12 col-md-6 h">
                    <form className="general-form" onSubmit={handleSubmit}>
                        <p>
                            <label className="form-label">
                                Username or email
                                <input className="form-control" type="text" name="identifier" autoComplete="username"
                                       required/>
                            </label>
                        </p>

                        <p>
                            <label className="form-label">
                                Password
                                <input className="form-control" type="password" name="password"
                                       autoComplete="current-password" required/>
                            </label>
                        </p>
                        {error && <p role="alert">{error}</p>}
                        <div className="d-flex gap-2">
                            <button type="submit" className="btn btn-main">
                                Log in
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