const TempleModels = require("./temple.model.js");


const Temples = TempleModels.Temple;
const Schedules = TempleModels.Schedule;
const TempleStatuses = TempleModels.TempleStatus;
const HomeAlerts = TempleModels.HomeAlert;
const Donations = TempleModels.Donation;
const Darshans = TempleModels.Darshan;
const Poojas = TempleModels.Pooja;

// const temple = {
//     templeName: "Vitthal Rukmini Mandir",
//     address: "Pandharpur, Maharashtra",
//     coordinates: [17.6805, 75.9224],
//     rules: [
//         "Maintain silence inside temple premises.",
//         "Remove footwear before entering.",
//         "Follow the queue system for darshan.",
//         "Photography may be restricted.",
//         "Maintain cleanliness.",
//         "Follow temple authorities' instructions."
//     ],
//     helpDesk: {
//         phone: "1234567890", 
//         hours: 24
//     }
// };

const schedule = {
    tempId: "6b306c9b47cbac5c5cb2b9de",
    events: [
        {
            name: "Kakad Aarti",
            time: new Date("2027-01-01T00:30:00.000Z")
        },
        {
            name: "Maha Pooja",
            time: new Date("2027-01-01T04:00:00.000Z")
        },
        {
            name: "Dhoop Aarti",
            time: new Date("2027-01-01T12:30:00.000Z")
        },
        {
            name: "Shej Aarti",
            time: new Date("2027-01-01T16:30:00.000Z")
        }
    ]
};

const templeStatus = {
    tempId: "6b306c9b47cbac5c5cb2b9de",
    status: "opened",
    wait: 40,
    nextEvent: {
        name: "Maha Pooja",
        time: 300 // Minutes from midnight (5:00 AM)
    },
    notice: "Main entrance is open for all devotees."
};

const homeAlert = {
    tempId: "6b306c9b47cbac5c5cb2b9de",
    message: "Special darshan arrangements are available."
};

const donations = [
    {
        tempId: "6b306c9b47cbac5c5cb2b9de",
        donationType: "individual",
        purpose: "annaChatra",
        amount: 1000,
        email: "rahul@gmail.com",
        mobile: "9876543210"
    },
    {
        tempId: "6b306c9b47cbac5c5cb2b9de",
        donationType: "organisational",
        purpose: "goshala",
        amount: 5000,
        email: "abc@gmail.com",
        mobile: "9876543211"
    },
    {
        tempId: "6b306c9b47cbac5c5cb2b9de",
        donationType: "individual",
        purpose: "general",
        amount: 2000,
        email: "amit@gmail.com",
        mobile: "9876543212"
    }
];

const darshanBookings = [
    {
        tempId: "6b306c9b47cbac5c5cb2b9de",
        date: new Date("2027-01-15"),
        totalPilgrims: 4,
        mobile: "9876543210",
        email: "rahul@gmail.com",
        address: "Pune, Maharashtra"
    },
    {
        tempId: "6b306c9b47cbac5c5cb2b9de",
        date: new Date("2027-01-16"),
        totalPilgrims: 2,
        mobile: "9876543211",
        email: "amit@gmail.com",
        address: "Mumbai, Maharashtra"
    },
    {
        tempId: "6b306c9b47cbac5c5cb2b9de",
        date: new Date("2027-01-17"),
        totalPilgrims: 6,
        mobile: "9876543212",
        email: "sagar@gmail.com",
        address: "Nashik, Maharashtra"
    }
];

const poojaBookings = [
    {
        tempId: "6b306c9b47cbac5c5cb2b9de",
        date: new Date("2027-01-20"),
        totalPilgrims: 2,
        mobile: "9876543210",
        email: "rahul@gmail.com",
        address: "Pune, Maharashtra",
        typeOfPooja: "tulsiPooja"
    },
    {
        tempId: "6b306c9b47cbac5c5cb2b9de",
        date: new Date("2027-01-21"),
        totalPilgrims: 3,
        mobile: "9876543211",
        email: "amit@gmail.com",
        address: "Mumbai, Maharashtra",
        typeOfPooja: "nityaPooja"
    },
    {
        tempId: "6b306c9b47cbac5c5cb2b9de",
        date: new Date("2027-01-22"),
        totalPilgrims: 5,
        mobile: "9876543212",
        email: "sagar@gmail.com",
        address: "Nashik, Maharashtra",
        typeOfPooja: "mahaNivedya"
    }
];

module.exports = async () => {
    // let temple1 = await Temples.insertOne(temple);

    // let schedules_res = await Schedules.create(schedule);
    // console.log("-----------schedule data------------");
    // console.log(schedules_res);

    // let templeStatus_res = await TempleStatuses.create(templeStatus);
    // console.log("-----------templeStatus data------------");
    // console.log(templeStatus_res);

    // let homeAlert_res = await HomeAlerts.create(homeAlert);
    // console.log("-----------homeAlerts data------------");
    // console.log(homeAlert_res);

    // let donation_res = await Donations.create(donations);
    // console.log("-----------donations data------------");
    // console.log(donation_res);

    // let darshan_res = await Darshans.create(darshanBookings);
    // console.log("-----------darshan data------------");
    // console.log(darshan_res);

    // let pooja_booking = await Poojas.insertMany(poojaBookings);
    // console.log("-----------pooja data------------");
    // console.log(pooja_booking);
}
