const { param } = require("express-validator")

const validateInput = [
    param("tempId")
        .notEmpty()
        .withMessage("Temple ID is required")
        .matches(/^[0-9a-fA-F]{24}$/)
        .withMessage("temple ID is not in format")
];

module.exports = validateInput;