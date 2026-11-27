import {Link, useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import api from "../src/api/api.js";
import EmployeeDetailsSection from "../components/EmployeeDetailsSection.jsx";

export default function EmployeeDetails()
{
    const {id} = useParams()
    const [employee, setEmployee] = useState(null)
    const [error, setError] = useState('')

    useEffect(() =>
    {
        const controller = new AbortController()

        async function loadEmployee()
        {
            setEmployee(null)
            setError('')

            try
            {
                const response = await api.get(`/api/v1/emp/employees/${id}`, {
                    signal: controller.signal,
                })
                setEmployee(response.data)
            }
            catch (err)
            {
                if (!controller.signal.aborted)
                {
                    setError(err.response?.data?.message || 'Could not load employee details.')
                }
            }
        }

        loadEmployee()
        return () => controller.abort()
    }, [id])
    return (
        <main>
            <div className="details-page">
                <h1>Employee details</h1>

                {error && <p role="alert">{error}</p>}
                {!error && !employee && <p>Loading employee…</p>}

                {employee && (
                    <EmployeeDetailsSection employee={employee}/>
                )}
                <Link to="/employees" className="btn btn-outline-primary btn-sm">Back to employees</Link>
            </div>
        </main>
    )
}