const students = require("../data/students");

// Reusable success response
const successResponse = (res, statusCode, message, data) => {
    return res.status(statusCode).json({
        success: true,
        message,
        data
    });
};

// Reusable error response
const errorResponse = (res, statusCode, message) => {
    return res.status(statusCode).json({
        success: false,
        message
    });
};

// Validate student data
const validateStudent = (body) => {
    const { name, email, course, enrollmentYear } = body;

    if (
        typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof course !== "string" || !course.trim() ||
        enrollmentYear === undefined || enrollmentYear === null ||
        String(enrollmentYear).trim() === ""
    ) {
        return "All fields are required";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
        return "Please enter a valid email address";
    }

    const year = Number(enrollmentYear);

    if (!Number.isInteger(year) || year < 1900 || year > 2100) {
        return "Please enter a valid enrollment year";
    }

    return null;
};

// GET all students
const getAllStudents = (req, res, next) => {
    try {
        return successResponse(
            res,
            200,
            "Students retrieved successfully",
            students
        );
    } catch (error) {
        next(error);
    }
};

// GET student by ID
const getStudentById = (req, res, next) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
            return errorResponse(res, 400, "Invalid student ID");
        }

        const student = students.find(s => s.id === id);

        if (!student) {
            return errorResponse(res, 404, "Student not found");
        }

        return successResponse(res, 200, "Student found", student);
    } catch (error) {
        next(error);
    }
};

// POST create student
const createStudent = (req, res, next) => {
    try {
        const validationError = validateStudent(req.body);

        if (validationError) {
            return errorResponse(res, 400, validationError);
        }

        const newId = students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1;

        const newStudent = {
            id: newId,
            name: req.body.name.trim(),
            email: req.body.email.trim(),
            course: req.body.course.trim(),
            enrollmentYear: Number(req.body.enrollmentYear)
        };

        students.push(newStudent);

        return successResponse(
            res,
            201,
            "Student created successfully",
            newStudent
        );
    } catch (error) {
        next(error);
    }
};

// PUT update student
const updateStudent = (req, res, next) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
            return errorResponse(res, 400, "Invalid student ID");
        }

        const student = students.find(s => s.id === id);

        if (!student) {
            return errorResponse(res, 404, "Student not found");
        }

        const validationError = validateStudent(req.body);

        if (validationError) {
            return errorResponse(res, 400, validationError);
        }

        student.name = req.body.name.trim();
        student.email = req.body.email.trim();
        student.course = req.body.course.trim();
        student.enrollmentYear = Number(req.body.enrollmentYear);

        return successResponse(
            res,
            200,
            "Student updated successfully",
            student
        );
    } catch (error) {
        next(error);
    }
};

// DELETE student
const deleteStudent = (req, res, next) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
            return errorResponse(res, 400, "Invalid student ID");
        }

        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            return errorResponse(res, 404, "Student not found");
        }

        const deletedStudent = students.splice(index, 1)[0];

        return successResponse(
            res,
            200,
            "Student deleted successfully",
            deletedStudent
        );
    } catch (error) {
        next(error);
    }
};

// SEARCH students by name or course
const searchStudents = (req, res, next) => {
    try {
        const query = (req.query.q || "").trim().toLowerCase();

        if (!query) {
            return errorResponse(res, 400, "Search query is required. Use ?q=value");
        }

        const results = students.filter(student =>
            student.name.toLowerCase().includes(query) ||
            student.course.toLowerCase().includes(query)
        );

        return successResponse(
            res,
            200,
            "Search completed successfully",
            results
        );
    } catch (error) {
        next(error);
    }
};

// GET total student count
const getStudentCount = (req, res, next) => {
    try {
        return successResponse(
            res,
            200,
            "Student count retrieved successfully",
            { totalStudents: students.length }
        );
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent,
    searchStudents,
    getStudentCount
};
