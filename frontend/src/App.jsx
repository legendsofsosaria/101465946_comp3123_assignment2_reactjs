import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import Login from '../pages/Login'
import Employees from '../pages/Employees'
import Signup from '../pages/Signup'
import EmployeeDetails from "../pages/EmployeeDetails.jsx"
import EmployeeNav from "../components/EmployeeNav.jsx";
import EmployeeForm from "../pages/EmployeeForm.jsx";
import GuestNav from "../components/GuestNav.jsx";
import NotFound from "../pages/NotFound.jsx";

function RequireAuth()
{
    const token = localStorage.getItem('token')
    console.log('RequireAuth ran. Token present?', Boolean(token))
    if (!token)
    {
        return <Navigate to="/login" replace/>
    }

    return (
        <>
            <EmployeeNav/>
            <Outlet/>
        </>
    )
}

export default function App()
{
    return (
        <Routes>
            <Route element={<><GuestNav /><Outlet /></>}>
                <Route path="/login" element={<Login/>}/>
                <Route path="/signup" element={<Signup/>}/>
            </Route>

            <Route element={<RequireAuth/>}>
                {/* Employee List w/ Search */}
                <Route path="/employees" element={<Employees/>}/>
                {/* Add Employee */}
                <Route path="/employees/add" element={<EmployeeForm/>}/>
                {/* Update Employee */}
                <Route path="/employees/:id/edit" element={<EmployeeForm/>}/>
                {/* View Employee Details */}
                <Route path="/employees/:id" element={<EmployeeDetails/>}/>
            </Route>

            <Route path="/" element={<Navigate to="/employees" replace/>}/>
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}