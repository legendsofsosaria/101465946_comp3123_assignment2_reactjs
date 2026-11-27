import api from "../src/api/api.js";
import {Link} from 'react-router-dom'

export default function EmployeeTable({employees, onDelete})
{
    return (
        <div className="table-responsive employee-table-wrap">
            <table className="table table-hover align-middle mb-0 employee-table">
                <thead>
                <tr>
                    <th scope="col">Employee Photo</th>
                    <th scope="col">Name</th>
                    <th scope="col">Department</th>
                    <th scope="col">Position</th>
                    <th scope="col">Actions</th>
                </tr>
                </thead>
                <tbody>
                {employees.map((employee) => (
                    <tr key={employee._id}>
                        <td className="employee-photo">
                            <img
                                src={employee.profile_picture
                                    ? new URL(employee.profile_picture, api.defaults.baseURL).href
                                    : '/employee-placeholder.png'}
                                alt={employee.profile_picture
                                    ? `${employee.first_name} ${employee.last_name}`
                                    : 'No profile picture'}
                                width={98}
                                height={98}
                                className="img-thumbnail"
                                style={{ objectFit: 'cover' }}
                            />
                        </td>
                        <td className="employee-name">
                            {employee.first_name} {employee.last_name}
                        </td>
                        <td>
                            <strong className="d-md-none">Department: </strong>
                            {employee.department}
                        </td>
                        <td>
                            <strong className="d-md-none">Position: </strong>
                            {employee.position}
                        </td>
                        <td className="employee-actions">
                            <div className="d-flex flex-wrap gap-2">
                                <Link
                                    to={`/employees/${employee._id}`}
                                    className="btn btn-outline-primary btn-sm"
                                >
                                    View
                                </Link>
                                <Link
                                    to={`/employees/${employee._id}/edit`}
                                    className="btn btn-outline-secondary btn-sm"
                                >
                                    Edit
                                </Link>
                                <button
                                    type="button"
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() => onDelete(employee)}
                                >
                                    Delete
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    )
}