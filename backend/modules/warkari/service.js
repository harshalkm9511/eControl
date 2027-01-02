const warkariRepository = require("./repository");

class warkariService {
    async getHomeData(tempId) {
        const temple = await warkariRepository.getTemple(tempId);
        if (!temple) {
            //throw error
        }
        const schedules = await warkariRepository.getSchedules(tempId);
        const homeStatus = await warkariRepository.getHomeStatus(tempId);

        const data = { schedules, homeStatus };
        return data;
    }
}

module.exports = new warkariService();