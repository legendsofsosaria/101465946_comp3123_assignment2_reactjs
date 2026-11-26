import {useEffect, useState} from 'react'
import api from '../src/api/api.js'
import EmployeeTable from '../components/EmployeeTable.jsx'
import {Link} from "react-router-dom";


export default function Employees()
{
    const [employees, setEmployees] = useState(null)
    const [error, setError] = useState('')

    // Delete the employee using the id of the employee
    // Send a confirmation message
    async function handleDelete(employee)
    {
        const name = `${employee.first_name} ${employee.last_name}`
        if (!window.confirm(`Delete ${name}? This cannot be undone.`)) return

        setError('')

        try
        {
            await api.delete(`/api/v1/emp/employees`, {params: {eid: employee._id}})
            setEmployees(current => current.filter(row => row._id !== employee._id))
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
    return (
        <main>
            <h1>Employees List</h1>
            {error && <p role="alert">{error}</p>}
            {!error && employees === null && <p>Loading employees…</p>}
            {employees?.length === 0 && <p>No employees yet.</p>}

            {/* Search box, clear, add button above the table */}
            <form onSubmit={handleSearch}>
                <label>
                    Department
                    <input type="searchType" name="department"/>
                </label>

                <label>
                    Position
                    <input type="searchType" name="position"/>
                </label>
                <button type="submit">Search</button>
                <button
                    type="button"
                    onClick={(event) =>
                    {
                        const form = event.currentTarget.form
                        form.reset()
                        form.requestSubmit()
                    }}
                >
                    Clear Filter
                </button>
                <Link to={`/employees/add`} className="btn btn-outline-secondary btn-sm">Add Employee</Link>{' '}
            </form>
            {/* Employee List table */}
            {employees && employees.length > 0 && (
                <EmployeeTable employees={employees} onDelete={handleDelete}/>
            )}
        </main>
    )
}