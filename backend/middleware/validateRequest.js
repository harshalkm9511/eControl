const { validationResult } = require("express-validator");

module.exports = async (req, res, next) => {
    const result = await validationResult(req);

    if (result && result.errors.length > 0){
        return res.status(400).json({
            status: "validation faild",
            errors: result.errors,
            success: false
        });
    }
    next();
};