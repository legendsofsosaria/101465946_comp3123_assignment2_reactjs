import api from "../src/api/api.js";
import {Link} from 'react-router-dom'

export default function EmployeeTable({employees, onDelete})
{
    return (
        <table>
            <thead>
            <tr>
                <th scope="col">Employee Photo</th>
                <th scope="col">Name</th>
                <th scope="col">Department</th>
                <th scope="col">Position</th>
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
                                width={98}
                                height={98}
                                className="img-thumbnail"
                                style={{objectFit: 'cover'}}
                            />
                        ) : (
                            '—'
                        )}
                    </td>
                    <td>{employee.first_name} {employee.last_name}</td>
                    <td>{employee.department}</td>
                    <td>{employee.position}</td>
                    <td>
                        <Link to={`/employees/${employee._id}`}
                              className="btn btn-outline-primary btn-sm">View</Link>{' '}
                    </td>
                    <td>
                        <Link to={`/employees/${employee._id}/edit`}
                              className="btn btn-outline-secondary btn-sm">Edit</Link>{' '}
                    </td>
                    <td>
                        <button
                            type="button"
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => onDelete(employee)}>Delete
                        </button>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    )
}