import "./sidebar.css"
import { NavLink, useLocation } from "react-router";

export default ({ activePage }) => {
    let content = [
        { to: "temple", icon: "fa-solid fa-place-of-worship temple", label: "Temple", end: true },
        { to: "medical", icon: "fa-solid fa-pills medicall", label: "Medical" },
        { to: "food", icon: "fa-solid fa-utensils food", label: "Food" },
        { to: "stay", icon: "fa-solid fa-bed stay", label: "Stay" },
        { to: "travel", icon: "fa-solid fa-bus travel", label: "Travel" },
        { to: "police", icon: "fa-solid fa-shield-halved police", label: "Police" }
    ];

    const currPath = useLocation().pathname;

    return (
        < div className="sidebar-container-services" id={currPath === "/" || currPath === "/signin" ? "auth_page_sidebar" : null} >
            <span>eControl</span>
            <div className="sidebar-navs">
                {content.map((ct) => {
                    return (
                        <NavLink
                            key={ct.to}
                            to={ct.to}
                            end={ct.end}
                            className={({ isActive }) =>
                                `sidebar-link ${isActive ? "active" : ""}`
                            }
                            >

                            <button
                                className="tab"
                                onClick={() => activePage(ct.to)}
                                key={ct.to}
                            >
                                <div className="tab-icon">
                                    <i className={ct.icon}></i>
                                </div>
                                <span id="tab-label">{ct.label}</span>
                            </button>
                        </NavLink>
                    )
                })}
            </div>
        </div >
    );
}