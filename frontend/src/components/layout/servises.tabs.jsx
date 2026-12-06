import "./servises.tabs.css"
import { NavLink } from "react-router";

export default () => {
    let content = [
        { to: "/warkari/services/temple", icon: "fa-solid fa-place-of-worship temple", label: "Temple", end: true },
        { to: "/warkari/services/medical", icon: "fa-solid fa-pills medicall", label: "Medical" },
        { to: "/warkari/services/food", icon: "fa-solid fa-utensils food", label: "Food" },
        { to: "/warkari/services/stay", icon: "fa-solid fa-bed stay", label: "Stay" },
        { to: "/warkari/services/sanitation", icon: "fa-solid fa-restroom sanitation", label: "Sanitation" },
        { to: "/warkari/services/water", icon: "fa-solid fa-droplet water", label: "Water" },
        { to: "/warkari/services/travel", icon: "fa-solid fa-bus travel", label: "Travel" },
        { to: "/warkari/services/police", icon: "fa-solid fa-shield-halved police", label: "Police" }
    ];

    return (
        < div className="container-services" >

            {content.map((ct) => {
                return (
                    <NavLink
                        to={ct.to}
                        key={ct.to}
                        end={ct.end}
                    >
                        <button className="tab" >
                            <div className="tab-icon">
                                <i class={ct.icon}></i>
                            </div>
                            <span id="tab-label">{ct.label}</span>
                        </button>
                    </NavLink>
                )
            })}

        </div >
    );
}