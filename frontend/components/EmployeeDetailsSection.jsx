import api from "../src/api/api.js";
import {Link} from "react-router-dom";

// Format the salary to include $ and ,
const salaryFormat = new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
})

// Format the timestamp
const dateFormat = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
})
export default function EmployeeDetailsSection({employee})
{
    return (
        <section>
            <h2>{employee.first_name} {employee.last_name}</h2>

            <img
                src={employee.profile_picture
                    ? new URL(employee.profile_picture, api.defaults.baseURL).href
                    : '/employee-placeholder.png'}
                alt={employee.profile_picture
                    ? `${employee.first_name} ${employee.last_name}`
                    : 'No profile picture'}
                width={248}
                height={248}
                className="img"
                style={{ objectFit: 'cover' }}
            />

            <dl>
                <dt>Employee ID</dt>
                <dd>{employee._id}</dd>

                <dt>Email</dt>
                <dd>{employee.email}</dd>

                <dt>Position</dt>
                <dd>{employee.position}</dd>

                <dt>Department</dt>
                <dd>{employee.department}</dd>

                <dt>Salary</dt>
                <dd>{salaryFormat.format(employee.salary)}</dd>

                <dt>Date of joining</dt>
                <dd>{dateFormat.format(new Date(employee.date_of_joining))}</dd>
            </dl>
            <Link
                to={`/employees/${employee._id}/edit`}
                className="btn btn-outline-secondary btn-sm"
            >
                Edit
            </Link>
            <Link to="/employees" className="btn btn-outline-primary btn-sm">Back to employees</Link>
        </section>
    )
}