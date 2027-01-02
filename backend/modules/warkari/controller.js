const { validationResult, matchedData } = require("express-validator");
const warkariService = require("./service");

module.exports = async function getHomeData(req, res) {
    const data = matchedData(req);
    if (!data) {
        //throw error
    }

    const result = await warkariService.getHomeData(data.tempId);
  
    if (!result) {
        //throw error
    }

    res.status(200).json(result);
}