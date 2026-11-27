import {Link, useNavigate} from "react-router-dom";
import {useState} from "react";
import api from "../src/api/api.js";

export default function Signup()
{
    const navigate = useNavigate()
    const [error, setError] = useState('')
    const [email, setEmail] = useState('')
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [submitting, setSubmitting] = useState(false)

    async function handleSubmit(event)
    {
        event.preventDefault()
        if (submitting) return

        if (!email.trim() || !username.trim() || !password.trim())
        {
            setError('Enter an email, username, and password.')
            return
        }

        setError('')
        setSubmitting(true)

        try
        {
            await api.post('/api/v1/user/signup', {
                email: email.trim(),
                username: username.trim(),
                password,
            })

            navigate('/login', {
                state: { successMessage: 'Account created. You can now log in.' }
            })
        }
        catch (err)
        {
            const message = err.response?.data?.message

            if (err.response?.status === 409)
            {
                setError(message || 'That username or email is already in use.')
            }
            else
            {
                setError(message || 'Unable to sign up. Please try again.')
            }
        }
        finally
        {
            setSubmitting(false)
        }
    }

    return (
        <main>
            <h1>Signup</h1>

            <div className="row g-3 justify-content-center">
                <div className="col-12 col-md-6 h">
                    <form className="general-form" onSubmit={handleSubmit}>
                        <p>
                            <label className="form-label">
                                Email
                                <input
                                    className="form-control"
                                    type="email"
                                    name="email"
                                    autoComplete="email"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    required
                                />
                            </label>
                        </p>

                        <p>
                            <label className="form-label">
                                Username
                                <input
                                    className="form-control"
                                    type="text"
                                    name="username"
                                    autoComplete="username"
                                    value={username}
                                    onChange={(event) => setUsername(event.target.value)}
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
                                    autoComplete="new-password"
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    required
                                />
                            </label>
                        </p>
                        {error && <p role="alert">{error}</p>}
                        <div className="d-flex gap-2">
                            <button type="submit" className="btn btn-main" disabled={submitting}>
                                {submitting ? 'Creating account…' : 'Sign up'}
                            </button>

                            <Link to="/login" className="btn btn-main">
                                Log in
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    )
}