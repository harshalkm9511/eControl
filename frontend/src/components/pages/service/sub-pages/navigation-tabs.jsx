import "./navigation-tabs.css"
import { NavLink } from "react-router";

export default ({ activePage }) => {
    let content = [
        { to: "temple", icon: "fa-solid fa-place-of-worship temple", label: "Temple", end: true },
        { to: "medical", icon: "fa-solid fa-pills medicall", label: "Medical" },
        { to: "food", icon: "fa-solid fa-utensils food", label: "Food" },
        { to: "stay", icon: "fa-solid fa-bed stay", label: "Stay" },
        { to: "sanitation", icon: "fa-solid fa-restroom sanitation", label: "Sanitation" },
        { to: "water", icon: "fa-solid fa-droplet water", label: "Water" },
        { to: "travel", icon: "fa-solid fa-bus travel", label: "Travel" },
        { to: "police", icon: "fa-solid fa-shield-halved police", label: "Police" }
    ];

    return (
        < div className="container-services" >
            {content.map((ct) => {
                return (
                    <button
                        className="tab"
                        onClick={()=> activePage(ct.to)}
                        key={ct.to}
                    >
                        <div className="tab-icon">
                            <i className={ct.icon}></i>
                        </div>
                        <span id="tab-label">{ct.label}</span>
                    </button>
                )
            })}
        </div >
    );
}