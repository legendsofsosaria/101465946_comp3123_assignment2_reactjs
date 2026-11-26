import api from "../src/api/api.js";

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

            {employee.profile_picture ? (
                <img
                    src={new URL(employee.profile_picture, api.defaults.baseURL).href}
                    alt={`${employee.first_name} ${employee.last_name}`}
                    width={248}
                    height={248}
                    className="rounded-corners"
                    style={{objectFit: 'cover'}}
                />
            ) : (
                <p>No profile picture.</p>
            )}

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
        </section>
    )
}