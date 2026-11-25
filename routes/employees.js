const auth = require("../middleware/auth.js")
const routes = require("express").Router();
const validateRequest = require("../middleware/validateRequest");
const {employeeValidationRules} = require("../validators/validationRules");
const { upload } = require('../middleware/upload');

const {
    getEmployees, createEmployee, getEmployeeId, updateEmployee, deleteEmployee, searchEmployee
} = require("../controllers/employeeController");

// Create employee
routes.post(
    "/employees",
    auth,
    upload.single('profile_picture'),
    employeeValidationRules,
    validateRequest,
    createEmployee
);

// Update employee
routes.put(
    "/employees/:eid",
    auth,
    upload.single('profile_picture'),
    employeeValidationRules,
    validateRequest,
    updateEmployee
);

// Other employee routes
routes.get("/employees/search", auth, searchEmployee);
routes.get("/employees/:eid", auth, getEmployeeId);
routes.delete("/employees", auth, deleteEmployee);
routes.get("/employees", auth, getEmployees);

module.exports = routes
