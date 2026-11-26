import {useNavigate} from "react-router-dom";

export default function EmployeeNav()
{
    const navigate = useNavigate()

    function handleLogout()
    {
        localStorage.removeItem('token')
        navigate('/login', {replace: true})
    }

    return (
        <button type="button" onClick={handleLogout}>Log out</button>
    )
}