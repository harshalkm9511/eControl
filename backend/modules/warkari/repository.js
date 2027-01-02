const { Temple, Schedule, TempleStatus,
    HomeAlert, Donation, Darshan, Pooja } = require("../temple/temple.model.js");


class warkariRepository {
    async getTemple(tempId) {
        const data = await Temple.findById(tempId);
        return data;
    }

    async getSchedules(tempId) {
        const data = await Schedule.findOne({ tempId });
        return data;
    }

    async getHomeStatus(tempId) {
        const data = await HomeAlert.findOne({ tempId });
        return data
    }
}

module.exports = new warkariRepository();