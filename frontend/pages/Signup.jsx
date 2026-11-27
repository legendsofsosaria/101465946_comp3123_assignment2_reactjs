import {Link, useNavigate} from "react-router-dom";
import {useState} from "react";
import api from "../src/api/api.js";

export default function Signup()
{
    const navigate = useNavigate()
    const [error, setError] = useState('')

    async function handleSubmit(event)
    {
        event.preventDefault()
        setError('')

        const signupForm = new FormData(event.currentTarget)

        try
        {
            const pageResponse = await api.post('/api/v1/user/signup', {
                email: signupForm.get('email').trim(),
                username: signupForm.get('username').trim(),
                password: signupForm.get('password'),
            })

            localStorage.setItem('token', pageResponse.data.token)
            navigate('/login')
        }
        catch (err)
        {
            setError(err.response?.data?.message || 'Unable to signup. Please try again.')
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
                                <input className="form-control" type="email" name="email" autoComplete="email" required/>
                            </label>
                        </p>

                        <p>
                            <label className="form-label">
                                Username
                                <input className="form-control" type="username" name="username" autoComplete="username" required/>
                            </label>
                        </p>

                        <p>
                            <label className="form-label">
                                Password
                                <input className="form-control" type="password" name="password" autoComplete="password" required/>
                            </label>
                        </p>
                        {error && <p role="alert">{error}</p>}
                        <div className="d-flex gap-2">
                            <button type="submit" className="btn btn-main">
                                Signup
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