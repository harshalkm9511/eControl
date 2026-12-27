import "./stay.service.css"
import { useState, useRef } from "react";
import femaleImg from "../../../../../public/people.png"

const cards = [
    {
        name: "Mauli hotel",
        likes: 15,
        currStatus: true,
        charges: "false",
        capacity: true,
        gender: "men",
        price: { perBed: 200, perRoom: 1000 },
        gallaryCard: [
            { image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800", caption: "Bedroom" },
            { image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800", caption: "Hall" },
            { image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800", caption: "Bathroom" },
            { image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800", caption: "Lobby" },
            { image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800", caption: "Interior" }
        ],
        facilities: {
            hotWater: true, toilets: 6, lockers: true, lift: true, wheelchairAccess: true, food: true, parking: true, laundry: false, wifi: true, ac: false, security: true, firstAid: true
        }
    },
    {
        name: "Vitthal vishram Kendra",
        likes: 152,
        currStatus: true,
        charges: "false",
        capacity: true,
        gender: "women",
        price: { perBed: 250, perRoom: 700 },
        gallaryCard: [
            { image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800", caption: "Bedroom" },
            { image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800", caption: "Hall" },
            { image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800", caption: "Bathroom" },
            { image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800", caption: "Lobby" },
            { image: "https://images.unsplash.com/photo-1615874694520-474822394e73?w=800", caption: "Interior" }
        ],
        facilities: {
            hotWater: false, toilets: 3, lockers: true, lift: false, wheelchairAccess: true, food: false, parking: false, laundry: true, wifi: false, ac: false, security: true, firstAid: true
        }
    },
    {
        name: "Sant Tukaram lauge",
        likes: 89,
        currStatus: false,
        charges: "false",
        capacity: true,
        gender: "family",
        price: { perBed: 300, perRoom: 900 },
        gallaryCard: [
            { image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800", caption: "Bedroom" },
            { image: "https://images.unsplash.com/photo-1600210572488-7a6b8e6c2f9d?w=800", caption: "Hall" },
            { image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800", caption: "Bathroom" },
            { image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800", caption: "Lounge" },
            { image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800", caption: "Interior" }
        ],
        facilities: {
            hotWater: true, toilets: 10, lockers: false, lift: true, wheelchairAccess: false, food: true, parking: true, laundry: true, wifi: true, ac: true, security: true, firstAid: true
        }
    },
    {
        name: "Sai stay place",
        likes: 210,
        currStatus: true,
        charges: "false",
        capacity: false,
        gender: "family",
        price: { perBed: 500, perRoom: 1500 },
        gallaryCard: [
            { image: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800", caption: "Bedroom" },
            { image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800", caption: "Hall" },
            { image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800", caption: "Bathroom" },
            { image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800", caption: "Lobby" },
            { image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800", caption: "Interior" }
        ],
        facilities: {
            hotWater: false, toilets: 4, lockers: false, lift: false, wheelchairAccess: false, food: true, parking: false, laundry: false, wifi: false, ac: false, security: false, firstAid: true
        }
    },
    {
        name: "Gajanan Maharaj Seva Kendra",
        likes: 178,
        currStatus: true,
        charges: "false",
        capacity: true,
        gender: "men",
        price: { perBed: 150, perRoom: 900 },
        gallaryCard: [
            { image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800", caption: "Bedroom" },
            { image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800", caption: "Hall" },
            { image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800", caption: "Bathroom" },
            { image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800", caption: "Lounge" },
            { image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800", caption: "Interior" }
        ],
        facilities: {
            hotWater: true, toilets: 8, lockers: true, lift: true, wheelchairAccess: true, food: true, parking: true, laundry: true, wifi: true, ac: true, security: true, firstAid: true
        }
    },

    {
        name: "Shree Ram Bhakt Niwas",
        likes: 67,
        currStatus: true,
        charges: "false",
        capacity: true,
        gender: "men",
        price: { perBed: 180, perRoom: 800 },
        gallaryCard: [
            { image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800", caption: "Bedroom" },
            { image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800", caption: "Hall" },
            { image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800", caption: "Bathroom" },
            { image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800", caption: "Lobby" },
            { image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800", caption: "Interior" }
        ],
        facilities: {
            hotWater: true, toilets: 5, lockers: true, lift: false, wheelchairAccess: false, food: true, parking: false, laundry: false, wifi: false, ac: false, security: true, firstAid: true
        }
    },

    {
        name: "Anand Dham Niwas",
        likes: 94,
        currStatus: true,
        charges: "false",
        capacity: false,
        gender: "women",
        price: { perBed: 220, perRoom: 850 },
        gallaryCard: [
            { image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800", caption: "Bedroom" },
            { image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800", caption: "Hall" },
            { image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800", caption: "Bathroom" },
            { image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800", caption: "Lobby" },
            { image: "https://images.unsplash.com/photo-1615874694520-474822394e73?w=800", caption: "Interior" }
        ],
        facilities: {
            hotWater: false, toilets: 7, lockers: true, lift: true, wheelchairAccess: true, food: false, parking: true, laundry: true, wifi: true, ac: false, security: true, firstAid: false
        }
    },
    {
        name: "Pandurang Seva Sadan",
        likes: 126,
        currStatus: false,
        charges: "false",
        capacity: true,
        gender: "family",
        price: { perBed: 350, perRoom: 1200 },
        gallaryCard: [
            { image: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800", caption: "Bedroom" },
            { image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800", caption: "Hall" },
            { image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800", caption: "Bathroom" },
            { image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800", caption: "Lobby" },
            { image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800", caption: "Interior" }
        ],
        facilities: {
            hotWater: true, toilets: 9, lockers: true, lift: true, wheelchairAccess: true, food: true, parking: true, laundry: true, wifi: true, ac: true, security: true, firstAid: true
        }
    },
    {
        name: "Morya Bhakta Niwas",
        likes: 43,
        currStatus: true,
        charges: "false",
        capacity: true,
        gender: "men",
        price: { perBed: 120, perRoom: 600 },
        gallaryCard: [
            { image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800", caption: "Bedroom" },
            { image: "https://images.unsplash.com/photo-1600210572488-7a6b8e6c2f9d?w=800", caption: "Hall" },
            { image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800", caption: "Bathroom" },
            { image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800", caption: "Lounge" },
            { image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800", caption: "Interior" }
        ],
        facilities: {
            hotWater: false, toilets: 3, lockers: false, lift: false, wheelchairAccess: false, food: true, parking: false, laundry: false, wifi: false, ac: false, security: true, firstAid: true
        }
    },
    {
        name: "Shivshakti Residency",
        likes: 235,
        currStatus: true,
        charges: "false",
        capacity: false,
        gender: "family",
        price: { perBed: 450, perRoom: 1800 },
        gallaryCard: [
            { image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800", caption: "Bedroom" },
            { image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800", caption: "Hall" },
            { image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800", caption: "Bathroom" },
            { image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800", caption: "Lobby" },
            { image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800", caption: "Interior" }
        ],
        facilities: {
            hotWater: true, toilets: 12, lockers: true, lift: true, wheelchairAccess: true, food: true, parking: true, laundry: true, wifi: true, ac: true, security: true, firstAid: true
        }
    },
    {
        name: "Bhakti Nivas",
        likes: 58,
        currStatus: true,
        charges: "false",
        capacity: true,
        gender: "women",
        price: { perBed: 175, perRoom: 750 },
        gallaryCard: [
            { image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800", caption: "Bedroom" },
            { image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800", caption: "Hall" },
            { image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800", caption: "Bathroom" },
            { image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800", caption: "Lobby" },
            { image: "https://images.unsplash.com/photo-1615874694520-474822394e73?w=800", caption: "Interior" }
        ],
        facilities: {
            hotWater: true, toilets: 5, lockers: true, lift: false, wheelchairAccess: true, food: false, parking: false, laundry: false, wifi: false, ac: false, security: true, firstAid: true
        }
    },
    {
        name: "Vithoba Krupa Lodge",
        likes: 113,
        currStatus: false,
        charges: "false",
        capacity: true,
        gender: "men",
        price: { perBed: 275, perRoom: 950 },
        gallaryCard: [
            { image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800", caption: "Bedroom" },
            { image: "https://images.unsplash.com/photo-1600210572486-724fe5c67fb0?w=800", caption: "Hall" },
            { image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800", caption: "Bathroom" },
            { image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800", caption: "Lobby" },
            { image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800", caption: "Interior" }
        ],
        facilities: {
            hotWater: false, toilets: 6, lockers: false, lift: true, wheelchairAccess: false, food: true, parking: true, laundry: true, wifi: false, ac: false, security: true, firstAid: false
        }
    },
    {
        name: "Sant Dnyaneshwar Niwas",
        likes: 187,
        currStatus: true,
        charges: "false",
        capacity: false,
        gender: "family",
        price: { perBed: 400, perRoom: 1400 },
        gallaryCard: [
            { image: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800", caption: "Bedroom" },
            { image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800", caption: "Hall" },
            { image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800", caption: "Bathroom" },
            { image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800", caption: "Lobby" },
            { image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800", caption: "Interior" }
        ],
        facilities: {
            hotWater: true, toilets: 8, lockers: true, lift: true, wheelchairAccess: true, food: true, parking: false, laundry: true, wifi: true, ac: true, security: true, firstAid: true
        }
    },
    {
        name: "Ramkrishna Dharamshala",
        likes: 76,
        currStatus: true,
        charges: "false",
        capacity: true,
        gender: "men",
        price: { perBed: 100, perRoom: 500 },
        gallaryCard: [
            { image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800", caption: "Bedroom" },
            { image: "https://images.unsplash.com/photo-1600210572488-7a6b8e6c2f9d?w=800", caption: "Hall" },
            { image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800", caption: "Bathroom" },
            { image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800", caption: "Lounge" },
            { image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800", caption: "Interior" }
        ],
        facilities: {
            hotWater: false, toilets: 4, lockers: false, lift: false, wheelchairAccess: false, food: true, parking: false, laundry: false, wifi: false, ac: false, security: false, firstAid: true
        }
    },
    {
        name: "Shree Krishna Guest House",
        likes: 264,
        currStatus: true,
        charges: "false",
        capacity: true,
        gender: "family",
        price: { perBed: 550, perRoom: 2000 },
        gallaryCard: [
            { image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800", caption: "Bedroom" },
            { image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800", caption: "Hall" },
            { image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800", caption: "Bathroom" },
            { image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800", caption: "Lobby" },
            { image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800", caption: "Interior" }
        ],
        facilities: {
            hotWater: true, toilets: 14, lockers: true, lift: true, wheelchairAccess: true, food: true, parking: true, laundry: true, wifi: true, ac: true, security: true, firstAid: true
        }
    }
];

function GetCard({ card }) {
    const [isOpen, setIsOpen] = useState(false);
    const detailsRef = useRef(null);

    const closeCard = () => {
        if (detailsRef.current) {
            detailsRef.current.open = false;
        }
    };

    return (
        <details
            className="provider-card"
            ref={detailsRef}
            onToggle={(e) => setIsOpen(e.currentTarget.open)}
        >
            <summary className="provider-card-summary">
                <div className="stay-card-heading">
                    <div className="stay-heading-col1">
                        <div className="stay-card-icon">
                            <i className="fa-solid fa-hotel"></i>
                        </div>

                        <span className="stay-card-name">
                            {card.name}
                        </span>
                    </div>

                    <div className="stay-card-likes">
                        <i className="fa-regular fa-heart"></i>
                        <span>{card.likes}</span>
                    </div>
                </div>

                <div className="stay-provider-tags">
                    <div id="tags">
                        {card.currStatus
                            ? <div className="stay-provider-tag tag-open">
                                <span>&bull;&nbsp;Available</span>
                            </div>
                            : <div className="stay-provider-tag tag-closed">
                                <i className="fa-solid fa-shop-slash"></i>
                                <span>Closed</span>
                            </div>
                        }
                        {card.gender === "men" && (
                            <div className="stay-provider-tag tag-limited">
                                <i className="fa-solid fa-user"></i>
                                <span>Men</span>
                            </div>
                        )}
                        {card.gender === "women" && (
                            <div className="stay-provider-tag tag-limited">
                                <img id="women-image" src={femaleImg} alt="#" />
                                <span>Women</span>
                            </div>
                        )}
                        {card.gender === "family" && (
                            <div className="stay-provider-tag tag-limited">
                                <i className="fa-solid fa-hourglass-start"></i>
                                <span>Family</span>
                            </div>
                        )}
                    </div>

                    <div id="price">
                        <div className="stay-provider-tag tag-price">
                            <span>&#8377; {card.price.perBed} / Bed per day</span>
                        </div>

                        <div className="stay-provider-tag tag-price">
                            <span>&#8377; {card.price.perRoom} / Room per day</span>
                        </div>
                    </div>

                </div>

                {!isOpen && (
                    <div className="stay-card-load-more">

                        <button
                            className="stay-direction"
                            type="button"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                            }}
                        >
                            <i className="fa-solid fa-location-arrow"></i>
                            Direction
                        </button>

                        <div className="stay-more-btn">
                            <span>Book</span>
                        </div>
                    </div>
                )}
            </summary>

            {isOpen && (
                <div className="provider-expanded-content">
                    <div className="expanded-menu-heading">
                        <span>Available facility</span>
                    </div>

                    <div className="stay-photos-container">
                        {card.gallaryCard.map((card) => {
                            return (
                                <div id="stay-card">
                                    <img src={card.image} alt="#" />
                                    <span>{card.caption}</span>
                                </div>
                            )
                        })}
                    </div>

                    <div className="stay-facilites">
                        {card.facilities.hotWater && <div className="stay-facility"><i className="fa-solid fa-droplet"></i><span>Hot water</span></div>}
                        {card.facilities.toilets > 0 && <div className="stay-facility"><i className="fa-solid fa-toilet-paper"></i><span>Toilets {card.facilities.toilets}</span></div>}
                        {card.facilities.lockers && <div className="stay-facility"><i className="fa-solid fa-lock"></i><span>Lokers</span></div>}
                        {card.facilities.lift && <div className="stay-facility"><i className="fa-solid fa-cable-car"></i><span>Lift</span></div>}
                        {card.facilities.wheelchairAccess && <div className="stay-facility"><i className="fa-solid fa-wheelchair"></i><span>Weelchair</span></div>}
                        {card.facilities.food && <div className="stay-facility"><i className="fa-solid fa-burger"></i><span>Food</span></div>}
                        {card.facilities.parking && <div className="stay-facility"><i className="fa-solid fa-square-parking"></i><span>Parking</span></div>}
                        {card.facilities.laundry && <div className="stay-facility"><i className="fa-solid fa-jug-detergent"></i><span>laundry</span></div>}
                        {card.facilities.wifi && <div className="stay-facility"><i className="fa-solid fa-wifi"></i><span>WiFi</span></div>}
                        {card.facilities.ac && <div className="stay-facility"><i className="fa-solid fa-fan"></i><span>AC</span></div>}
                        {card.facilities.security && <div className="stay-facility"><i className="fa-solid fa-shield-halved"></i><span>Security</span></div>}
                        {card.facilities.firstAid && <div className="stay-facility"><i className="fa-solid fa-suitcase-medical"></i><span>First-Aid</span></div>}
                    </div>

                    <div className="stay-card-load-more">
                        <button
                            className="stay-direction"
                            type="button"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                            }}
                        >
                            <i className="fa-solid fa-location-arrow"></i>
                            Direction
                        </button>

                        <div className="stay-more-btn">
                            <span> Book</span>
                        </div>
                    </div>

                    <button
                        className="stay-show-less"
                        type="button"
                        onClick={closeCard}
                    >
                        <i className="fa-solid fa-chevron-up"></i>
                        Show Less
                    </button>
                </div>
            )}
        </details>
    );
}

export default function FoodService() {
    return (
        <div className="stay-page-container">
            <div className="stay-provider-filters">
                <button>All</button>
                <button>Free</button>
                <button>Fasting food</button>
                <button>Vegetarian</button>
                <button>Open now</button>
            </div>
            
            <div className="stay-cards">
                {cards.map((cd) => (
                    <GetCard key={cd.name} card={cd} />
                ))}
            </div>
        </div>
    );
}
