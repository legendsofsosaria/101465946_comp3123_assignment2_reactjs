import '../src/styles/nav.css'
import {Link} from "react-router-dom";

export default function GuestNav()
{
    return (
        <nav className="navbar text-white">
            <div className="container flex-column flex-md-row align-items-start align-items-md-center gap-2">
      <span className="text-white mb-3 nav-text">
        Employee Management Portal
      </span>

                <div className="d-flex flex-wrap gap-2 ms-md-auto">
                    <Link to="/login" className="btn btn-outline-light btn-lg">
                        Log in
                    </Link>
                    <Link to="/signup" className="btn btn-outline-light btn-lg">
                        Sign up
                    </Link>
                </div>
            </div>
        </nav>
    )
}