import "./food.service.css";
import { useState, useRef } from "react";

const cards = [
    {
        name: "Mauli food center",
        likes: 15,
        currStatus: true,
        charges: "false",
        food_category: "veg",
        donation: true,
        stock: true,
        menus: [
            { name: "Puri bhaji", price: 150, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400" },
            { name: "Khichdi", price: 100, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400" },
            { name: "Upma", price: 60, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400" },
            { name: "Dal rice", price: 120, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400" },
            { name: "Dal baati", price: 150, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400" }
        ]
    },
    {
        name: "Vitthal Annadan Kendra",
        likes: 152,
        currStatus: true,
        charges: "true",
        food_category: "veg",
        donation: true,
        stock: true,
        menus: [
            { name: "Misal pav", price: 80, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400" },
            { name: "Poha", price: 40, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400" },
            { name: "Puran poli", price: 100, image: "https://images.unsplash.com/photo-1605197161470-5d5e4e8b6c9b?w=400" },
            { name: "Veg thali", price: 130, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400" },
            { name: "Sabudana khichdi", price: 70, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400" }
        ]
    },
    {
        name: "Sant Tukaram Bhojanalay",
        likes: 89,
        currStatus: false,
        charges: "false",
        food_category: "veg",
        donation: false,
        stock: true,
        menus: [
            { name: "Dal khichdi", price: 90, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400" },
            { name: "Chapati bhaji", price: 110, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400" },
            { name: "Masala rice", price: 80, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400" },
            { name: "Curd rice", price: 70, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400" },
            { name: "Sheera", price: 50, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400" }
        ]
    },
    {
        name: "Sai Prasad Food Corner",
        likes: 210,
        currStatus: true,
        charges: "true",
        food_category: "both",
        donation: true,
        stock: false,
        menus: [
            { name: "Paneer thali", price: 180, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400" },
            { name: "Veg pulao", price: 100, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400" },
            { name: "Dal tadka", price: 90, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400" },
            { name: "Chicken thali", price: 220, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400" },
            { name: "Chapati", price: 15, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400" }
        ]
    },
    {
        name: "Gajanan Maharaj Seva Kendra",
        likes: 178,
        currStatus: true,
        charges: "false",
        food_category: "veg",
        donation: true,
        stock: true,
        menus: [
            { name: "Puri bhaji", price: 120, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400" },
            { name: "Dal rice", price: 100, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400" },
            { name: "Khichdi", price: 80, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400" },
            { name: "Buttermilk", price: 25, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400" },
            { name: "Fruit prasad", price: 50, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=400" }
        ]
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
                <div className="food-card-heading">
                    <div className="food-heading-col1">
                        <div className="food-card-icon">
                            <i className="fa-solid fa-utensils"></i>
                        </div>

                        <span className="food-card-name">
                            {card.name}
                        </span>
                    </div>

                    <div className="food-card-likes">
                        <i className="fa-regular fa-heart"></i>
                        <span>{card.likes}</span>
                    </div>
                </div>

                <div className="food-provider-tags">
                    {card.currStatus
                        ? <div className="food-provider-tag tag-open">
                            <i className="fa-solid fa-shop"></i>
                            <span>Open Now</span>
                        </div>
                        : <div className="food-provider-tag tag-closed">
                            <i className="fa-solid fa-shop-slash"></i>
                            <span>Closed</span>
                        </div>
                    }

                    {card.charges === "true" && (
                        <div className="food-provider-tag tag-free">
                            <i className="fa-solid fa-gift"></i>
                            <span>Free</span>
                        </div>
                    )}

                    {card.stock && (
                        <div className="food-provider-tag tag-limited">
                            <i className="fa-solid fa-hourglass-start"></i>
                            <span>Limited</span>
                        </div>
                    )}

                    {card.food_category === "veg" && (
                        <div className="food-provider-tag tag-veg">
                            <i className="fa-brands fa-pagelines"></i>
                            <span>Veg</span>
                        </div>
                    )}

                    {card.food_category === "both" && (
                        <div className="food-provider-tag tag-mixed">
                            <i className="fa-solid fa-utensils"></i>
                            <span>Veg & Non-veg</span>
                        </div>
                    )}

                    {card.donation && (
                        <div className="food-provider-tag tag-annadan">
                            <i className="fa-solid fa-plate-wheat"></i>
                            <span>Annadan</span>
                        </div>
                    )}
                </div>

                {!isOpen && (
                    <div className="food-card-load-more">

                        <button
                            className="food-direction"
                            type="button"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                // Add direction functionality here
                            }}
                        >
                            <i className="fa-solid fa-location-arrow"></i>
                            Direction
                        </button>

                        <div className="food-more-btn">
                            <span>••• More</span>
                        </div>
                    </div>
                )}
            </summary>

            {isOpen && (
                <div className="provider-expanded-content">

                    <div className="expanded-menu-heading">
                        <span>Available Food</span>
                        <span>{card.menus.length} items</span>
                    </div>

                    <div className="menu-cards-container">
                        {card.menus.map((mn) => (
                            <div className="menu-card" key={mn.name}>
                                <div className="menu-img">
                                    <img src={mn.image} alt={mn.name} />
                                </div>

                                <span className="menu-name">
                                    {mn.name}
                                </span>

                                <span className="menu-price">
                                    ₹{mn.price}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="food-card-load-more">

                        <button
                            className="food-direction"
                            type="button"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                // Add direction functionality here
                            }}
                        >
                            <i className="fa-solid fa-location-arrow"></i>
                            Direction
                        </button>

                        <div className="food-more-btn">
                            <span><i className="fa-solid fa-hand-holding-heart"></i> Annadan</span>
                        </div>

                    </div>

                    <button
                        className="food-show-less"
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
        <div className="food-page-container">
            <div className="food-provider-filters">
                <button>All</button>
                <button>Free</button>
                <button>Fasting food</button>
                <button>Vegetarian</button>
                <button>Open now</button>
            </div>
            <div className="food-cards">
                {cards.map((cd) => (
                    <GetCard key={cd.name} card={cd} />
                ))}
            </div>
        </div>
    );
}
