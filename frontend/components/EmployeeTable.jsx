import api from "../src/api/api.js";
import { Link } from 'react-router-dom'

export default function EmployeeTable({ employees }) {
    return (
        <table>
            <thead>
            <tr>
                <th scope="col">Employee Photo</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Position</th>
                <th scope="col">Salary</th>
            </tr>
            </thead>
            <tbody>
            {employees.map((employee) => (
                <tr key={employee._id}>
                    <td>
                        {employee.profile_picture ? (
                            <img
                                src={new URL(employee.profile_picture, api.defaults.baseURL).href}
                                alt={`${employee.first_name} ${employee.last_name}`}
                                width={48}
                                height={48}
                                style={{ objectFit: 'cover', borderRadius: '50%' }}
                            />
                        ) : (
                            '—'
                        )}
                    </td>
                    <td>{employee.first_name} {employee.last_name}</td>
                    <td>{employee.email}</td>
                    <td>{employee.position}</td>
                    <td>{employee.department}</td>
                    <td>
                        <Link to={`/employees/${employee._id}`}>View</Link>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    )
}