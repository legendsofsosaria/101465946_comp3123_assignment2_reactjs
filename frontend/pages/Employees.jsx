import { useEffect, useState } from 'react'
import api from '../src/api/api.js'
import EmployeeTable from '../components/EmployeeTable.jsx'

export default function Employees() {
    const [employees, setEmployees] = useState(null)
    const [error, setError] = useState('')

    useEffect(() => {
        const controller = new AbortController()

        async function loadEmployees() {
            try {
                const response = await api.get('/api/v1/emp/employees', {
                    signal: controller.signal,
                })
                setEmployees(response.data)
            } catch (err) {
                if (!controller.signal.aborted) {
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

            {employees && employees.length > 0 && (
                <EmployeeTable employees={employees} />
            )}
        </main>
    )
}