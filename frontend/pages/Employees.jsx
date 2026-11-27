import {useEffect, useState} from 'react'
import {useLocation} from 'react-router-dom'
import api from '../src/api/api.js'
import EmployeeTable from '../components/EmployeeTable.jsx'


export default function Employees()
{
    const [employees, setEmployees] = useState(null)
    const [hasActiveFilters, setHasActiveFilters] = useState(false)
    const [error, setError] = useState('')

    // Delete the employee using the id of the employee
    // Send a confirmation message
    async function handleDelete(employee)
    {
        const name = `${employee.first_name} ${employee.last_name}`
        if (!window.confirm(`Delete ${name}? This cannot be undone.`)) return

        setError('')
        setSuccessMessage('')

        try
        {
            await api.delete(`/api/v1/emp/employees`, {params: {eid: employee._id}})
            setEmployees(current => current.filter(row => row._id !== employee._id))
            setSuccessMessage(`${employee.first_name} ${employee.last_name} was deleted.`)
        }
        catch (err)
        {
            setError(err.response?.data?.message || 'Could not delete employee.')
        }
    }

    // Search the employee list for department and/or position
    async function handleSearch(event)
    {
        event.preventDefault()

        const searchForm = new FormData(event.currentTarget)
        const department = searchForm.get('department').trim()
        const position = searchForm.get('position').trim()

        const params = {}
        if (department) params.department = department
        if (position) params.position = position

        setError('')
        setEmployees(null)

        // Use the search endpoint and the search parameters
        try
        {
            const searchEndpoint = '/api/v1/emp/employees'
            const searchResponse = department || position
                ? await api.get(`${searchEndpoint}/search`, {params})
                : await api.get(searchEndpoint)

            setEmployees(searchResponse.data)
            setHasActiveFilters(Boolean(department.trim() || position.trim()))
        }
        catch (err)
        {
            setError(err.response?.data?.message || 'Could not load employees.')
        }
    }

    useEffect(() =>
    {
        const controller = new AbortController()

        // Load the list of employees using employees endpoint
        async function loadEmployees()
        {
            try
            {
                const response = await api.get('/api/v1/emp/employees', {
                    signal: controller.signal,
                })
                setEmployees(response.data)
            }
            catch (err)
            {
                if (!controller.signal.aborted)
                {
                    setError(err.response?.data?.message || 'Could not load employees.')
                }
            }
        }

        loadEmployees()
        return () => controller.abort()
    }, [])
    const { state } = useLocation()
    const [successMessage, setSuccessMessage] = useState(state?.successMessage ?? '')
    return (
        <main className="container py-4">
            <h1>Employees List</h1>
            {successMessage && (
                <p className="text-center text-success" role="status">
                    {successMessage}
                </p>
            )}
            {error && <p role="alert">{error}</p>}
            {!error && employees === null && <h5 className="text-center">Loading employees…</h5>}
            {!error && employees?.length === 0 && (
                <h5 className="text-center">
                    {hasActiveFilters
                        ? 'No employees match these filters.'
                        : 'No employees yet.'}
                </h5>
            )}

            {/* Search box, clear, add button above the table */}
            <div className="d-flex justify-content-center">
                <form onSubmit={handleSearch} className="employee-search mb-3">
                    <div className="row g-3 align-items-end">
                        <label className="col-12 col-sm-6 col-lg mb-0">
                            Department
                            <input
                                type="search"
                                name="department"
                                className="form-control mt-1"
                            />
                        </label>

                        <label className="col-12 col-sm-6 col-lg mb-0">
                            Position
                            <input
                                type="search"
                                name="position"
                                className="form-control mt-1"
                            />
                        </label>

                        <div className="col-12 col-lg-auto d-flex flex-wrap gap-2">
                            <button type="submit" className="btn btn-main">
                                Search
                            </button>
                            <button
                                type="button"
                                className="btn btn-main"
                                onClick={(event) =>
                                {
                                    const form = event.currentTarget.form
                                    form.reset()
                                    form.requestSubmit()
                                }}
                            >
                                Clear filters
                            </button>
                        </div>
                    </div>
                </form>
            </div>

            {/* Employee List table */}
            {employees && employees.length > 0 && (
                <EmployeeTable employees={employees} onDelete={handleDelete}/>
            )}
        </main>
    )
}