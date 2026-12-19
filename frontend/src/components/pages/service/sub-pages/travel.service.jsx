
import { useState, useRef } from "react";
import "./travel.service.css";

const vehicleData = [
    {
        id: 1,
        name: "Ramesh Patil",
        initials: "RP",
        type: "independent",
        vehicle: "Own tempo traveller",
        rating: 4.8,
        likes: 19,
        verified: true,
        shareable: false,
        seats: 12,
        bookedSeats: 0,
        price: 5500,
        priceType: "trip",
        buttonText: "Book vehicle",
        status: "Available",
        route: "Swargate, Pune → Pandharpur, via Saswad.",
        timing: "Contact the owner to confirm departure time.",
        photos: [
            { caption: "Front", image: "front" },
            { caption: "Seats", image: "seats" },
            { caption: "Luggage", image: "luggage" }
        ],
        driver: "Ramesh Patil",
        licence: "Checked 14 Oct 2026",
        vehicleNumber: "MH 12 •• 4321",
        fitness: "Checked 02 Sep 2026",
        facilities: ["Luggage carrier", "Water on board", "First-aid box", "Phone charger"],
        payment: "Free cancellation up to 24 hours before departure."
    },
    {
        id: 2,
        name: "Anil Shinde",
        initials: "AS",
        type: "independent",
        vehicle: "Own car",
        rating: 4.5,
        likes: 12,
        verified: true,
        shareable: true,
        seats: 4,
        bookedSeats: 2,
        price: 400,
        priceType: "seat",
        buttonText: "Request seat",
        status: "Available",
        route: "Swargate, Pune → Pandharpur.",
        timing: "Departure time will be confirmed by the driver.",
        photos: [
            { caption: "Front", image: "front" },
            { caption: "Interior", image: "seats" },
            { caption: "Boot", image: "luggage" }
        ],
        driver: "Anil Shinde",
        licence: "Verified",
        vehicleNumber: "MH 12 •• 7621",
        fitness: "Verified",
        facilities: ["AC", "Phone charger", "First-aid box"],
        payment: "Pay per seat. Contact the driver for cancellation details."
    },
    {
        id: 3,
        name: "Kalyani Travels",
        initials: "KT",
        type: "company",
        vehicle: "Tempo traveller",
        rating: 4.2,
        reviews: 21,
        likes: 31,
        verified: true,
        shareable: true,
        seats: 12,
        bookedSeats: 6,
        price: 450,
        priceType: "seat",
        buttonText: "Request seat",
        status: "Available",
        route: "Swargate, Pune → Pandharpur, via Saswad.",
        timing: "Boarding time is agreed with the owner after you contact them.",
        photos: [
            { caption: "Front", image: "front" },
            { caption: "Seats", image: "seats" },
            { caption: "Luggage", image: "luggage" }
        ],
        driver: "Sunil J.",
        licence: "Checked 14 Oct 2026",
        vehicleNumber: "MH 12 •• 4321",
        fitness: "Checked 02 Sep 2026",
        facilities: ["Luggage carrier", "Water on board", "First-aid box", "Phone charger"],
        payment: "Free cancellation up to 24 hours before departure."
    },
    {
        id: 4,
        name: "Vitthal Travels",
        initials: "VT",
        type: "company",
        vehicle: "AC bus",
        rating: 4.6,
        reviews: 34,
        likes: 42,
        verified: true,
        shareable: true,
        seats: 40,
        bookedSeats: 24,
        price: 600,
        priceType: "seat",
        buttonText: "Request seat",
        status: "Available",
        route: "Pune Station → Pandharpur.",
        timing: "Departure at 7:00 AM.",
        photos: [
            { caption: "Front", image: "front" },
            { caption: "Interior", image: "seats" },
            { caption: "Luggage", image: "luggage" }
        ],
        driver: "Prakash More",
        licence: "Verified",
        vehicleNumber: "MH 14 •• 5632",
        fitness: "Verified",
        facilities: ["AC", "Water on board", "Charging point", "First-aid box"],
        payment: "Online payment accepted. Cancellation depends on booking policy."
    },
    {
        id: 5,
        name: "Sagar Jadhav",
        initials: "SJ",
        type: "independent",
        vehicle: "Own SUV",
        rating: 4.7,
        likes: 16,
        verified: true,
        shareable: true,
        seats: 7,
        bookedSeats: 3,
        price: 500,
        priceType: "seat",
        buttonText: "Request seat",
        status: "Available",
        route: "Deccan, Pune → Pandharpur.",
        timing: "Departure time to be confirmed.",
        photos: [
            { caption: "Front", image: "front" },
            { caption: "Seats", image: "seats" },
            { caption: "Boot", image: "luggage" }
        ],
        driver: "Sagar Jadhav",
        licence: "Verified",
        vehicleNumber: "MH 12 •• 8214",
        fitness: "Verified",
        facilities: ["AC", "Luggage carrier", "Phone charger"],
        payment: "Pay per seat directly to the driver."
    },
    {
        id: 6,
        name: "Mauli Travels",
        initials: "MT",
        type: "company",
        vehicle: "Mini bus",
        rating: 4.3,
        reviews: 18,
        likes: 27,
        verified: true,
        shareable: false,
        seats: 20,
        bookedSeats: 0,
        price: 8500,
        priceType: "trip",
        buttonText: "Book vehicle",
        status: "Available",
        route: "Swargate, Pune → Pandharpur.",
        timing: "Flexible departure after booking confirmation.",
        photos: [
            { caption: "Front", image: "front" },
            { caption: "Interior", image: "seats" },
            { caption: "Luggage", image: "luggage" }
        ],
        driver: "Ganesh Pawar",
        licence: "Verified",
        vehicleNumber: "MH 12 •• 3215",
        fitness: "Verified",
        facilities: ["Luggage carrier", "Water on board", "First-aid box"],
        payment: "Full vehicle booking. Contact the company for cancellation terms."
    },
    {
        id: 7,
        name: "Rahul More",
        initials: "RM",
        type: "independent",
        vehicle: "Own car",
        rating: 4.4,
        likes: 9,
        verified: true,
        shareable: true,
        seats: 4,
        bookedSeats: 1,
        price: 350,
        priceType: "seat",
        buttonText: "Request seat",
        status: "Available",
        route: "Katraj, Pune → Pandharpur.",
        timing: "Morning departure.",
        photos: [
            { caption: "Front", image: "front" },
            { caption: "Interior", image: "seats" },
            { caption: "Boot", image: "luggage" }
        ],
        driver: "Rahul More",
        licence: "Verified",
        vehicleNumber: "MH 12 •• 9821",
        fitness: "Verified",
        facilities: ["AC", "Phone charger", "First-aid box"],
        payment: "Pay per seat directly to the driver."
    },
    {
        id: 8,
        name: "Pandharpur Express",
        initials: "PE",
        type: "company",
        vehicle: "Tempo traveller",
        rating: 4.8,
        reviews: 42,
        likes: 56,
        verified: true,
        shareable: true,
        seats: 17,
        bookedSeats: 10,
        price: 550,
        priceType: "seat",
        buttonText: "Request seat",
        status: "Available",
        route: "Pune, Swargate → Pandharpur.",
        timing: "Departure at 6:30 AM.",
        photos: [
            { caption: "Front", image: "front" },
            { caption: "Seats", image: "seats" },
            { caption: "Luggage", image: "luggage" }
        ],
        driver: "Amol Deshmukh",
        licence: "Verified",
        vehicleNumber: "MH 14 •• 6312",
        fitness: "Verified",
        facilities: ["AC", "Luggage carrier", "Water on board", "First-aid box"],
        payment: "Online and direct payment accepted."
    },
    {
        id: 9,
        name: "Nitin Pawar",
        initials: "NP",
        type: "independent",
        vehicle: "Own tempo traveller",
        rating: 4.6,
        likes: 22,
        verified: true,
        shareable: false,
        seats: 13,
        bookedSeats: 0,
        price: 6000,
        priceType: "trip",
        buttonText: "Book vehicle",
        status: "Available",
        route: "Pune Station → Pandharpur.",
        timing: "Contact owner for departure details.",
        photos: [
            { caption: "Front", image: "front" },
            { caption: "Seats", image: "seats" },
            { caption: "Luggage", image: "luggage" }
        ],
        driver: "Nitin Pawar",
        licence: "Verified",
        vehicleNumber: "MH 12 •• 4412",
        fitness: "Verified",
        facilities: ["Luggage carrier", "Water on board", "Phone charger"],
        payment: "Whole vehicle booking. Contact owner for payment details."
    },
    {
        id: 10,
        name: "Sai Yatra Travels",
        initials: "SY",
        type: "company",
        vehicle: "AC bus",
        rating: 4.5,
        reviews: 29,
        likes: 38,
        verified: true,
        shareable: false,
        seats: 32,
        bookedSeats: 0,
        price: 12000,
        priceType: "trip",
        buttonText: "Book vehicle",
        status: "Available",
        route: "Pune → Pandharpur via Saswad.",
        timing: "Departure time after booking confirmation.",
        photos: [
            { caption: "Front", image: "front" },
            { caption: "Interior", image: "seats" },
            { caption: "Luggage", image: "luggage" }
        ],
        driver: "Mahesh Kulkarni",
        licence: "Verified",
        vehicleNumber: "MH 14 •• 7412",
        fitness: "Verified",
        facilities: ["AC", "Water on board", "Charging point", "First-aid box"],
        payment: "Book the complete vehicle through the company."
    }
];

function VehicleSearch() {
    const [pilgrims, setPilgrims] = useState(4);
    const [from, setFrom] = useState("Pune, Swargate");
    const [to, setTo] = useState("Pandharpur");
    const [date, setDate] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();
        console.log({
            from,
            to,
            date,
            pilgrims
        });
    };

    return (
        <form className="vehicle-search-container" onSubmit={handleSearch}>
            <h3 className="vehicle-search-title">
                Find a vehicle
            </h3>

            <div className="vehicle-search-fields">
                <div className="vehicle-input-group">
                    <label htmlFor="vehicle-from">FROM</label>
                    <select
                        id="vehicle-from"
                        value={from}
                        onChange={(e) => setFrom(e.target.value)}
                    >
                        <option>Pune, Swargate</option>
                        <option>Pune Station</option>
                        <option>Deccan</option>
                        <option>Katraj</option>
                    </select>
                </div>

                <div className="vehicle-input-group">
                    <label htmlFor="vehicle-to">TO</label>
                    <select
                        id="vehicle-to"
                        value={to}
                        onChange={(e) => setTo(e.target.value)}
                    >
                        <option>Pandharpur</option>
                        <option>Alandi</option>
                        <option>Dehu</option>
                    </select>
                </div>

                <div className="vehicle-input-group">
                    <label htmlFor="vehicle-date">DATE</label>
                    <input
                        type="date"
                        id="vehicle-date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                    />
                </div>

                <div className="vehicle-input-group">
                    <label>PILGRIMS</label>

                    <div className="pilgrim-counter">

                        <button
                            type="button"
                            disabled={pilgrims <= 1}
                            onClick={() =>
                                setPilgrims(p => Math.max(1, p - 1))
                            }
                        >
                            −
                        </button>

                        <span>{pilgrims}</span>

                        <button
                            type="button"
                            onClick={() => setPilgrims(p => p + 1)}
                        >
                            +
                        </button>
                    </div>
                </div>
            </div>

            <button
                type="submit"
                className="vehicle-search-button"
            >
                Search
            </button>
        </form>
    );
}

function GetVehicleCard({ card }) {
    const detailsRef = useRef(null);

    const closeCard = () => {
        if (detailsRef.current) {
            detailsRef.current.open = false;
        }
    };

    const [isOpen, setIsOpen] = useState(false);
    const [isLiked, setIsLiked] = useState(false);

    const isCompany = card.type === "company";

    return (
        <details
            className="vehicle-card"
            ref={detailsRef}
            onToggle={(e) => setIsOpen(e.currentTarget.open)}
        >
            <summary className="vehicle-card-summary">
                <div className="vehicle-card-header">
                    <div className={`vehicle-avatar ${card.type}`}>
                        {card.initials}
                    </div>

                    <div className="vehicle-header-info">
                        <h3>{card.name}</h3>

                        <span className={`sharing-tag ${card.shareable ? "shareable" : "non-shareable"}`}>
                            {card.shareable ? "Shareable" : "Non-shareable"}
                        </span>
                    </div>

                    <button
                        type="button"
                        className={`vehicle-like-button ${isLiked ? "liked" : ""
                            }`}
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setIsLiked(!isLiked);
                        }}
                    >
                        {isLiked ? <i className="fa-regular fa-heart"></i> : <i className="fa-regular fa-heart"></i>}
                        {" "}
                        {card.likes + (isLiked ? 1 : 0)}
                    </button>
                </div>

                <div className="vehicle-summary">
                    <div className="vehicle-summary-item">
                        <span>
                            {card.shareable ? "Seats left" : "Seats"}
                        </span>

                        <strong>
                            {card.shareable ? `${card.seats - card.bookedSeats} of ${card.seats}` : `${card.seats} seats`}
                        </strong>
                    </div>

                    <div className="vehicle-summary-item">
                        <span>Price</span>

                        <strong>
                            ₹{card.price.toLocaleString("en-IN")} / {card.priceType}
                        </strong>
                    </div>

                    <div className="vehicle-summary-item">
                        <span>Status</span>
                        <strong>{card.status}</strong>
                    </div>
                </div>

                {!isOpen && (
                    <div className="vehicle-card-actions">
                        <button
                            type="button"
                            className="vehicle-primary-button"
                            onClick={(e) => e.preventDefault()}
                        >
                            {card.buttonText}
                        </button>

                        <div className="vehicle-more-button">
                            More &nbsp; &bull; &bull; &bull;
                        </div>
                    </div>
                )}
            </summary>

            {isOpen && (
                <div className="vehicle-expanded-content">
                    <section className="vehicle-detail-section">

                        <h4>ROUTE AND TIMING</h4>

                        <p>{card.route}</p>
                        <p>{card.timing}</p>
                    </section>

                    <section className="vehicle-detail-section">
                        <h4>PHOTOS</h4>

                        <div className="vehicle-photos-container">
                            {card.photos.map((photo, index) => (
                                <div
                                    key={index}
                                    className={`vehicle-photo ${photo.image}`}
                                >
                                    <span>{photo.caption}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="vehicle-detail-section">
                        <h4>SEATS</h4>

                        <div className="seat-progress-track">
                            <div
                                className="seat-progress-fill"
                                style={{
                                    width: `${(card.bookedSeats / card.seats) * 100
                                        }%`
                                }}
                            />
                        </div>

                        <div className="seat-progress-info">
                            <span>
                                {card.bookedSeats} booked
                            </span>

                            <span>
                                {card.seats - card.bookedSeats} seats available
                            </span>
                        </div>
                    </section>

                    <section className="vehicle-detail-section">
                        <h4>DRIVER AND VEHICLE</h4>

                        <div className="vehicle-info-list">
                            <span>Driver</span>
                            <strong>{card.driver}</strong>

                            <span>Licence</span>
                            <strong>{card.licence}</strong>

                            <span>Vehicle</span>
                            <strong>{card.vehicleNumber}</strong>

                            <span>Fitness</span>
                            <strong>{card.fitness}</strong>
                        </div>
                    </section>

                    <section className="vehicle-detail-section">
                        <h4>FACILITIES</h4>

                        <div className="vehicle-facilities">
                            {card.facilities.map((facility, index) => (
                                <span key={index}>
                                    {facility}
                                </span>
                            ))}
                        </div>
                    </section>

                    <section className="vehicle-detail-section">
                        <h4>PAYMENT AND CANCELLATION</h4>

                        <p className="vehicle-payment-info">
                            {card.payment}
                        </p>
                    </section>

                    <div className="vehicle-expanded-actions">
                        <button
                            type="button"
                            className="vehicle-contact-button"
                        >
                            Contact {isCompany ? "owner" : "driver"}
                        </button>

                        <button
                            type="button"
                            className="vehicle-primary-button"
                        >
                            {card.buttonText}
                        </button>
                    </div>

                    <button
                        type="button"
                        className="vehicle-show-less-button"
                        onClick={closeCard}
                    >
                        Show less ⌃
                    </button>
                </div>
            )}
        </details>
    );
}

export default function TravelService() {
    return (
        <div className="travel-service-container">
            <VehicleSearch />

            <div className="vehicle-list-container">
                {vehicleData.map((card) => (
                    <GetVehicleCard
                        key={card.id}
                        card={card}
                    />
                ))}
            </div>
        </div>
    );
}
