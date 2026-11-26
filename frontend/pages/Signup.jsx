import {useNavigate} from "react-router-dom";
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

            <form onSubmit={handleSubmit}>
                <p>
                    <label>
                        Email
                        <input type="email" name="email" autoComplete="email" required/>
                    </label>
                </p>

                <p>
                    <label>
                        Username
                        <input type="username" name="username" autoComplete="username" required/>
                    </label>
                </p>

                <p>
                    <label>
                        Password
                        <input type="password" name="password" autoComplete="password" required/>
                    </label>
                </p>
                {error && <p role="alert">{error}</p>}
                <button type="submit">Signup</button>
            </form>
        </main>
    )
}