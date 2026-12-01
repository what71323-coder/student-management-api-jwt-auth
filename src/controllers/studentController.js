
const mongoose = require("mongoose");
const Student = require("../models/Student");

// Success response
const successResponse = (res, statusCode, message, data) => {
    return res.status(statusCode).json({
        success: true,
        message,
        data
    });
};

// Error response
const errorResponse = (res, statusCode, message) => {
    return res.status(statusCode).json({
        success: false,
        message
    });
};

// Handle MongoDB errors
const handleError = (res, error) => {
    console.error(error);

    if (error.code === 11000) {
        return errorResponse(res, 409, "Email already exists");
    }

    if (error.name === "ValidationError") {
        const message = Object.values(error.errors)
            .map(err => err.message)
            .join(", ");

        return errorResponse(res, 400, message);
    }

    if (error.name === "CastError") {
        return errorResponse(res, 400, "Invalid student ID");
    }

    return errorResponse(res, 500, "Internal server error");
};

// Validate student data
const validateStudent = (body) => {
    const { name, email, course, enrollmentYear } = body;

    if (
        typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof course !== "string" || !course.trim() ||
        enrollmentYear === undefined ||
        enrollmentYear === null ||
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

// Validate MongoDB ObjectId
const validateId = (id) => mongoose.isValidObjectId(id);

// GET all students
const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find();

        return successResponse(
            res,
            200,
            "Students retrieved successfully",
            students
        );
    } catch (error) {
        return handleError(res, error);
    }
};

// GET student by ID
const getStudentById = async (req, res) => {
    try {
        const id = req.params.id;

        if (!validateId(id)) {
            return errorResponse(res, 400, "Invalid student ID");
        }

        const student = await Student.findById(id);

        if (!student) {
            return errorResponse(res, 404, "Student not found");
        }

        return successResponse(res, 200, "Student found", student);
    } catch (error) {
        return handleError(res, error);
    }
};

// POST create student
const createStudent = async (req, res) => {
    try {
        const validationError = validateStudent(req.body);

        if (validationError) {
            return errorResponse(res, 400, validationError);
        }

        const student = await Student.create({
            name: req.body.name.trim(),
            email: req.body.email.trim(),
            course: req.body.course.trim(),
            enrollmentYear: Number(req.body.enrollmentYear)
        });

        return successResponse(
            res,
            201,
            "Student created successfully",
            student
        );
    } catch (error) {
        return handleError(res, error);
    }
};

// PUT update student
const updateStudent = async (req, res) => {
    try {
        const id = req.params.id;

        if (!validateId(id)) {
            return errorResponse(res, 400, "Invalid student ID");
        }

        const validationError = validateStudent(req.body);

        if (validationError) {
            return errorResponse(res, 400, validationError);
        }

        const student = await Student.findByIdAndUpdate(
            id,
            {
                name: req.body.name.trim(),
                email: req.body.email.trim(),
                course: req.body.course.trim(),
                enrollmentYear: Number(req.body.enrollmentYear)
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return errorResponse(res, 404, "Student not found");
        }

        return successResponse(
            res,
            200,
            "Student updated successfully",
            student
        );
    } catch (error) {
        return handleError(res, error);
    }
};

// DELETE student
const deleteStudent = async (req, res) => {
    try {
        const id = req.params.id;

        if (!validateId(id)) {
            return errorResponse(res, 400, "Invalid student ID");
        }

        const student = await Student.findByIdAndDelete(id);

        if (!student) {
            return errorResponse(res, 404, "Student not found");
        }

        return successResponse(
            res,
            200,
            "Student deleted successfully",
            student
        );
    } catch (error) {
        return handleError(res, error);
    }
};

// SEARCH students by name or course
const searchStudents = async (req, res) => {
    try {
        const query = (req.query.q || "").trim();

        if (!query) {
            return errorResponse(
                res,
                400,
                "Search query is required. Use ?q=value"
            );
        }

        const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        const students = await Student.find({
            $or: [
                { name: { $regex: safeQuery, $options: "i" } },
                { course: { $regex: safeQuery, $options: "i" } }
            ]
        });

        return successResponse(
            res,
            200,
            "Search completed successfully",
            students
        );
    } catch (error) {
        return handleError(res, error);
    }
};

// GET total student count
const getStudentCount = async (req, res) => {
    try {
        const totalStudents = await Student.countDocuments();

        return successResponse(
            res,
            200,
            "Student count retrieved successfully",
            { totalStudents }
        );
    } catch (error) {
        return handleError(res, error);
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
