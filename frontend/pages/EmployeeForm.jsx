import {useEffect, useState} from 'react'
import {useNavigate, useParams} from 'react-router-dom'
import api from '../src/api/api.js'

export default function EmployeeForm()
{
    const navigate = useNavigate()
    const [error, setError] = useState('')
    const [saving, setSaving] = useState(false)
    const {id} = useParams()
    const [employee, setEmployee] = useState(null)
    const [loadError, setLoadError] = useState('')

    useEffect(() =>
    {
        if (!id) return // Add mode starts with a blank form

        const controller = new AbortController()

        async function loadEmployee()
        {
            setLoadError('')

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
                    setLoadError(err.response?.data?.message || 'Could not load employee.')
                }
            }
        }

        loadEmployee()
        return () => controller.abort()
    }, [id])

    async function handleSubmit(event)
    {
        event.preventDefault()
        if (saving) return

        setError('')
        setSaving(true)

        try
        {
            const form = new FormData(event.currentTarget)
            const picture = form.get('profile_picture')
            let body = form

            if (!picture?.name)
            {
                form.delete('profile_picture')
                body = Object.fromEntries(form)
                body.salary = Number(body.salary)
            }

            if (id)
            {
                await api.put(`/api/v1/emp/employees/${id}`, body)
            }
            else
            {
                await api.post('/api/v1/emp/employees', body)
            }
            navigate('/employees')
        }
        catch (err)
        {
            setError(err.response?.data?.message || 'Could not add employee.')
        }
        finally
        {
            setSaving(false)
        }
    }

    if (id && loadError) return <p role="alert">{loadError}</p>
    if (id && employee?._id !== id) return <p>Loading employee…</p>

    return (<main>

            <form onSubmit={handleSubmit}>
                <label>
                    First Name
                    <input className="form-control"
                           name="first_name"
                           defaultValue={employee?.first_name ?? ''}
                           required
                    />
                </label>
                <label>Last Name
                    <input className="form-control"
                           name="last_name"
                           defaultValue={employee?.last_name ?? ''}
                           required
                    />
                </label>
                <label>Profile Picture
                    <input className="form-control"
                           type="file"
                           name="profile_picture"
                    />
                </label>
                <label>Email
                    <input className="form-control"
                           type="email"
                           name="email"
                           defaultValue={employee?.email ?? ''}
                           required
                    />
                </label>
                <label>Position
                    <input className="form-control"
                           name="position"
                           defaultValue={employee?.position ?? ''}
                           required
                    />
                </label>
                <label>Salary
                    <input className="form-control"
                           type="number"
                           step="0.01"
                           name="salary"
                           defaultValue={employee?.salary ?? ''}
                           required
                    />
                </label>
                <label>Department
                    <input className="form-control"
                           name="department"
                           defaultValue={employee?.department ?? ''}
                           required
                    />
                </label>
                <label>Date of Joining
                    <input className="form-control"
                           type="date"
                           name="date_of_joining"
                           defaultValue={employee?.date_of_joining?.slice(0, 10) ?? ''}
                           required
                    />
                </label>
                {error && <p role="alert">{error}</p>}
                <button type="submit" disabled={saving}>
                    {saving ? 'Saving…' : id ? 'Update employee' : 'Add employee'}
                </button>
            </form>
        </main>
    )
}
// Form to create new employee
