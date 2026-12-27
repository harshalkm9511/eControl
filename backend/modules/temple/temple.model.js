const mongoose = require("mongoose");

const templeSchema = mongoose.Schema(
    {
        templeName: {
            type: String,
            required: true,
            minLength: 10,
            maxLength: 30
        },
        address: {
            type: String,
            required: true,
            minLength: 10,
            maxLength: 30
        },
        coordinates: [Number],
        rules: [String],
        streamURL: {
            type: String
        },
        helpDesk: {
            phone: {
                type: String,
                required: true,
                match: /^[0-9]{10}$/
            },
            hours: {
                type: Number,
                min: 1,
                max: 24,
                required: true
            }
        }
    }
);

const scheduleSchema = mongoose.Schema(
    {
        tempId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Temple",
            required: true,
            unique: true
        },
        events: [
            {
                name: {
                    type: String,
                    required: true,
                    maxLength: 15,
                    minLength: 10
                },
                time: {
                    type: Date,
                    required: true
                },
                createdAt: {
                    type: Date,
                    default: Date.now,
                }
            }
        ],
        createdAt: {
            type: Date,
            default: Date.now,
        }
    }
);

const templeStatusSchema = mongoose.Schema(
    {
        tempId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Temple",
            required: true,
            unique: true
        },
        status: {
            type: String,
            enum: ["opened", "closed"],
            required: true
        },
        wait: {
            type: Number,
            min: 20,
            required: true
        },
        nextEvent: {
            name: {
                type: String,
                required: true,
                maxLength: 20
            },
            time: {
                type: Number,
                required: true
            }
        },
        updated: {
            type: Date,
            default: Date.now
        },
        notice: {
            type: String,
            required: true,
            minLength: 20,
            maxLength: 50
        }
    }
);

const homeAlertsSchema = mongoose.Schema(
    {
        tempId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Temple",
            required: true,
            unique: true
        },
        message: {
            type: String,
            required: true,
            minLength: 20,
            maxLength: 50
        }
    }
);

const donationSchema = mongoose.Schema(
    {
        tempId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Temple",
            required: true,
        },
        donationType: {
            type: String,
            enum: ["individual", "organisational"],
            required: true
        },
        purpose: {
            type: String,
            enum: ["general", "annaChatra", "goshala"],
            required: true
        },
        amount: {
            type: Number,
            required: true,
            min: 500
        },
        email: {
            type: String,
            lowercase: true,
            required: true
        },
        mobile: {
            type: String,
            required: true,
            match: /^[0-9]{10}$/
        }
    }
);

const darshanBookingSchema = mongoose.Schema(
    {
        tempId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Temple",
            required: true,
        },
        date: {
            type: Date,
            required: true
        },
        totalPilgrims: {
            type: Number,
            required: true,
            max: 10,
            min: 1
        },
        mobile: {
            type: String,
            required: true,
            match: /^[0-9]{10}$/
        },
        email: {
            type: String,
            lowercase: true,
            required: true
        },
        address: {
            type: String,
            required: true,
            maxLength: 50
        },
    }
);

const poojaBookingSchama = mongoose.Schema(
    {
        tempId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Temple",
            required: true,
        },
        date: {
            type: Date,
            required: true
        },
        totalPilgrims: {
            type: Number,
            required: true,
            min: 1,
            max: 10
        },
        mobile: {
            type: String,
            required: true,
            match: /^[0-9]{10}$/
        },
        email: {
            type: String,
            lowercase: true,
            required: true
        },
        address: {
            type: String,
            required: true,
            maxLength: 50
        },
        typeOfPooja: {
            type: String,
            enum: ["nityaPooja", "tulsiPooja", "padyaPooja", "chandanUtiPooja", "mahaNivedya"],
            required: true
        }
    }
);

const templeModels = {
    Temple: mongoose.model("Temple", templeSchema),
    Schedule: mongoose.model("Schedule", scheduleSchema),
    TempleStatus: mongoose.model("TempleStatus", templeStatusSchema),
    HomeAlert: mongoose.model("HomeAlerts", homeAlertsSchema),
    Donation: mongoose.model("Donations", donationSchema),
    Darshan: mongoose.model("Darshan", darshanBookingSchema),
    Pooja: mongoose.model("Pooja", poojaBookingSchama),
}

module.exports = templeModels;