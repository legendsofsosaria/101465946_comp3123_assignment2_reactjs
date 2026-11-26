import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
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

            <form onSubmit={handleSubmit}>
                <p>
                    <label>
                        Username or email
                        <input type="text" name="identifier" autoComplete="username" required/>
                    </label>
                </p>

                <p>
                    <label>
                        Password
                        <input type="password" name="password" autoComplete="current-password" required/>
                    </label>
                </p>
                {error && <p role="alert">{error}</p>}
                <button type="submit">Log in</button>
            </form>
        </main>
    )
}