import "./food.service.css"
import { useState } from "react";
let cards = [
    {
        name: "Mauli food center",
        likes: 15,
        currStatus: true,
        charges: "false",
        food_category: "veg",
        donation: true,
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
    console.log(card);
    let [isOpen, setIsOpen] = useState(true);
    return (
        <details className="provider-card">

            <summary className="provider-card-summary">
                <div className="food-card-heading">
                    <div id="food-card-icon" ><i class="fa-solid fa-utensils"></i></div>
                    <span id="food-card-name">{card.name}</span>
                    <div id="food-card-likes"><i class="fa-regular fa-heart"></i><span id="likes">{card.likes}</span></div>
                </div>
                <div className="food-card-content">
                    {card.currStatus && <div><i></i> <span>Open Now</span></div>}
                    {card.charges && <div><i></i> <span>Free</span></div>}
                    {card.stock && <div><i></i> <span>Limited</span></div>}
                    {card.food_category === "veg" && <div><i></i> <span>Veg</span></div>}
                    {card.donation && <div><i></i> <span>Annadan</span></div>}
                </div>
                {isOpen &&
                    <div className="food-card-load-more">
                        <button><i></i> Direction</button>
                        <button>&bull;&bull;&bull; More</button>
                    </div>
                }
            </summary>

            <div className="provider-expanded-content">


                <button>Show Less</button>
            </div>

        </details>
    )
}

export default () => {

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
                {cards.map((cd) => {
                    return (<GetCard card={cd} />)
                })}
            </div>
        </div>
    );
}