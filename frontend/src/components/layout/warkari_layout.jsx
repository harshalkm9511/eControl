import "./warkari.css"
import { Outlet, useLocation } from "react-router"
import { useState, useEffect } from "react"
import NavHome from "./navbars/navbar.home"
import BottonNav from "./navbars/navbar.botton-nav"
import NavServices from "./navbars/navbar.servies"
import NavMap from "./navbars/navbar.map"
import NavNotification from "./navbars/navbar.notification"
import NavEmergency from "./navbars/navbar.emregency"
import Sidebar from "./navbars/sidebar"

function topNavbar() {
    const location = useLocation();
    const currPath = location.pathname;

    switch (currPath) {
        case "/warkari":
            return <NavHome />;
        case "/warkari/services":
            return <NavServices />
        case "/warkari/emergency":
            return <NavEmergency />;
        case "/warkari/map":
            return <NavMap />;
        case "/warkari/notification":
            return <NavNotification />;
        default:
            return null;
    }
}

function layout() {
    const location = useLocation();
    const currPath = location.pathname;

    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => {
            setWidth(window.innerWidth);
        };

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (

        <div className="warkari-page">

            {/* {topNavbar()} */}

            <div className="tabs" id={currPath === "/" || currPath === "/signin" ? "auth_page" : null}>
                <div className="main-content">
                    <Outlet />
                </div>
            </div>

            {currPath != "/" || currPath != "/signin"
                ? <BottonNav /> : null}

            {width >= 1000 && <Sidebar />}

        </div>
    );
}

export { topNavbar, layout };