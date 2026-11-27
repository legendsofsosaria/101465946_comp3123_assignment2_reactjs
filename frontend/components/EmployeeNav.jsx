import {Link, useNavigate} from "react-router-dom";
import '../src/styles/nav.css'

export default function EmployeeNav()
{
    const navigate = useNavigate()

    function handleLogout()
    {
        localStorage.removeItem('token')
        navigate('/login', {replace: true})
    }

    return (
        <nav className="navbar text-white">
            <div className="container flex-column flex-md-row align-items-start align-items-md-center gap-2">
      <span className="text-white mb-3 nav-text">
        Employee Manager
      </span>

                <div className="d-flex flex-wrap gap-2 ms-md-auto">
                    <Link to="/employees/add" className="btn btn-outline-light btn-lg">
                        Add employee
                    </Link>
                    <Link to="/employees" className="btn btn-outline-light btn-lg">
                        Employee List
                    </Link>

                    <button
                        type="button"
                        className="btn btn-outline-light btn-lg"
                        onClick={handleLogout}
                    >
                        Log out
                    </button>
                </div>
            </div>
        </nav>
    )
}