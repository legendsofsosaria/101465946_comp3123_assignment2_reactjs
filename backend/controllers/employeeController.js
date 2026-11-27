const employeeModel = require("../models/employee");
const {logger, errorLogger, securityLogger} = require("../utils/logger");
const fs = require('fs')
const path = require('path')

const deleteUploadedFile = async (file) =>
{
    if (!file) return;

    try
    {
        await fs.promises.unlink(file.path);
    }
    catch (error)
    {
        errorLogger.error(
            {err: error, filename: file.filename},
            "Failed to delete uploaded file"
        );
    }
};
const deleteProfilePicture = async (pictureUrl) =>
{
    if (!pictureUrl) return;

    const filename = path.basename(pictureUrl);
    const picturePath = path.join(
        __dirname,
        '../uploads/profile-pictures',
        filename
    );

    try
    {
        await fs.promises.unlink(picturePath);
    }
    catch (error)
    {
        errorLogger.error(
            {err: error, filename},
            "Failed to delete profile picture"
        );
    }
};

const getEmployees = async (req, res) =>
{
    try
    {
        // Find all employees that match the requesting user's id from the database
        const employees = await employeeModel.find({user: req.user.id});

        // Log creation
        logger.info(
            {userId: req.user.id, count: employees.length},
            "Employees retrieved successfully"
        );
        // return 200 response
        return res.status(200).json(employees);
    }
        // Handle errors
    catch (error)
    {
        errorLogger.error(
            {err: error, userId: req.user.id},
            "Failed to retrieve employees"
        );
        return res.status(500).json({message: "Server error"});
    }
};

const createEmployee = async (req, res) =>
{
    try
    {
        const {
            first_name,
            last_name,
            email,
            position,
            salary,
            date_of_joining,
            department
        } = req.body;

        const existingEmployee = await employeeModel.findOne({
            email: email.trim().toLowerCase(),
            user: req.user.id
        });
        if (existingEmployee)
        {
            errorLogger.error(
                {err: "Duplicate employee"},
            );
            await deleteUploadedFile(req.file);
            return res.status(400).json({message: "Employee already exists"});
        }

        // Remove whitespace
        const employeeData = {
            first_name: first_name.trim(),
            last_name: last_name.trim(),
            email: email.trim().toLowerCase(),
            profile_picture: req.file
                ? `/uploads/profile-pictures/${req.file.filename}`
                : null,
            position: position.trim(),
            salary,
            date_of_joining,
            department: department.trim(),
            user: req.user.id
        };

        // Associate authenticated user
        const newEmployee = new employeeModel(employeeData);
        await newEmployee.save();

        // Log successfully saving employee
        logger.info(
            {userId: req.user.id, employeeId: newEmployee._id},
            "Employee saved successfully"
        );

        return res.status(201)
            .json({
                message: "Employee created successfully",
                employee: newEmployee
            });
    }
        // Handle errors and log them
    catch (error)
    {
        await deleteUploadedFile(req.file);

        errorLogger.error(
            {err: error, userId: req.user.id},
            "Failed to create employee"
        );
        return res.status(500).json({message: "Server error"});
    }
}

const searchEmployee = async (req, res) =>
{
    try
    {
        const {department, position} = req.query;

        // Make sure the eid was provided
        if (!department && !position)
        {
            errorLogger.error(
                {err: "Either department or position must be provided"},
            );
            return res.status(400).json({message: "Employee department or position is required"});
        }

        // Escape special regex characters
        const escapeRegex = (value) =>
        {
            return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        };

        // Build search query
        const searchQuery = {
            user: req.user.id
        };

        if (department)
        {
            searchQuery.department = {
                $regex: escapeRegex(department),
                $options: "i"
            };
        }

        if (position)
        {
            searchQuery.position = {
                $regex: escapeRegex(position),
                $options: "i"
            };
        }

        const employees = await employeeModel.find(searchQuery);

        // Log creation
        logger.info(
            {userId: req.user.id, count: employees.length},
            "Employees searched successfully"
        );
        // return 200 response
        return res.status(200).json(employees);
    }
        // Handle errors
    catch (error)
    {
        errorLogger.error(
            {err: error, userId: req.user.id},
            "Failed to retrieve employees"
        );
        return res.status(500).json({message: "Server error"});
    }
}

// Get employee by id
const getEmployeeId = async (req, res) =>
{
    try
    {
        // Find the employee that matches the provided eid from the request params
        const employee = await employeeModel.findOne({
            _id: req.params.eid,
            user: req.user.id
        });

        if (!employee)
        {
            securityLogger.warn(
                {
                    employeeId: req.params.eid,
                    userId: req.user.id
                },
                "Employee not found or access denied"
            );

            return res.status(404).json({
                message: "Employee not found"
            });
        }

        // Log success
        logger.info(
            {userId: req.user.id, employeeId: employee._id},
            "Employee found successfully"
        );

        return res.status(200).json(employee);
    }
        // Handle errors and log them
    catch (error)
    {
        errorLogger.error(
            {err: error, userId: req.user.id},
            "Failed to get employee"
        );
        return res.status(500).json({message: "Server error"});
    }
}

// Update employee
const updateEmployee = async (req, res) =>
{
    let updateSucceeded = false;
    try
    {
        const {eid} = req.params;

        // Only allow employee fields to be updated
        const allowedFields = [
            "first_name",
            "last_name",
            "email",
            "position",
            "salary",
            "date_of_joining",
            "department"
        ];

        const updateData = {};

        for (const field of allowedFields)
        {
            if (req.body[field] !== undefined)
            {
                updateData[field] = req.body[field];
            }
        }

        // Add new profile picture if one was uploaded
        if (req.file)
        {
            updateData.profile_picture = `/uploads/profile-pictures/${req.file.filename}`;
        }

        if (Object.keys(updateData).length === 0)
        {
            return res.status(400).json({
                message: "No update information provided"
            });
        }

        const existingEmployee = await employeeModel.findOne({
            _id: eid,
            user: req.user.id
        });

        if (!existingEmployee)
        {
            await deleteUploadedFile(req.file);
            return res.status(404).json({message: "Employee not found"});
        }

        // Find and update the employee belonging to this user
        const employee = await employeeModel.findOneAndUpdate(
            {
                _id: eid,
                user: req.user.id
            },
            {$set: updateData},
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        if (!employee)
        {
            await deleteUploadedFile(req.file);
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        // Delete old profile picture if it was replaced
        if (req.file && existingEmployee.profile_picture)
        {
            const oldPicture = path.basename(existingEmployee.profile_picture);
            const oldPicturePath = path.join(
                __dirname,
                '../uploads/profile-pictures',
                oldPicture
            );

            try
            {
                await fs.promises.unlink(oldPicturePath);
            }
            catch (cleanupError)
            {
                errorLogger.error(
                    {err: cleanupError, employeeId: employee._id},
                    "Failed to delete old profile picture"
                );
            }
        }

        // Log success
        logger.info(
            {userId: req.user.id, employeeId: employee._id},
            "Employee updated successfully"
        );

        updateSucceeded = true;

        return res.status(200).json({
            message: "Employee updated successfully",
            employee
        });
    }
        // Handle errors and log them
    catch (error)
    {
        if (!updateSucceeded)
        {
            await deleteUploadedFile(req.file);
        }

        errorLogger.error(
            {err: error, userId: req.user.id},
            "Failed to update employee"
        );

        return res.status(500).json({
            message: "Server error"
        });
    }
};

// Delete employee with matching ID
const deleteEmployee = async (req, res) =>
{
    try
    {
        // get the employee ID from the request query
        const {eid} = req.query;

        // Make sure the eid was provided
        if (!eid)
        {
            errorLogger.error(
                {err: "eid was not provided"},
            );
            return res.status(400).json({message: "Employee ID is required"});
        }

        // Find one in the database that matches and delete, make sure the user matches requesting user
        const employee = await employeeModel.findOne({
            _id: eid,
            user: req.user.id
        });

        if (!employee)
        {
            return res.status(404).json({message: "Employee not found!"});
        }

        await employeeModel.deleteOne({
            _id: eid,
            user: req.user.id
        });

        // Delete associated profile picture
        await deleteProfilePicture(employee.profile_picture);

        // If the employee doesn't exist, send 404 not found
        if (!employee)
        {
            errorLogger.error(
                {err: "Employee not found"},
            );
            return res.status(404).json({message: "Employee not found!"});
        }

        // Log success
        logger.info(
            {userId: req.user.id, employeeId: employee._id},
            "Employee deleted successfully"
        );

        return res.status(204).send();
    }
        // Handle errors and log them
    catch (error)
    {
        errorLogger.error(
            {err: error, userId: req.user.id},
            "Failed to delete employee"
        );
        return res.status(500).json({message: "Server error"});
    }
}

module.exports = {getEmployees, createEmployee, getEmployeeId, updateEmployee, deleteEmployee, searchEmployee};

