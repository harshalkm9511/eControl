import { Outlet } from "react-router";
import { useState, useEffect } from "react";
import "./services.css"
import NavigationTabs from "./sub-pages/navigation-tabs"

import TempleService from "./sub-pages/temple.service"
import MedicalService from "./sub-pages/medical.service"
import FoodService from "./sub-pages/food.service"
import PoliceService from "./sub-pages/police.service"
import SanitationService from "./sub-pages/sanitation.service"
import StayService from "./sub-pages/stay.service"
import WaterService from "./sub-pages/water.service"
import TravelService from "./sub-pages/travel.service"
import { topNavbar as HeaderNav } from "../../layout/warkari_layout";

export default () => {
    let [activePage, setActivePage] = useState("temple");
    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => {
            setWidth(window.innerWidth);
        };

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    let page = () => {
        switch (activePage) {
            case "temple":
                return <TempleService />;
            case "medical":
                return <MedicalService />;
            case "food":
                return <FoodService />
            case "police":
                return <PoliceService />;
            case "sanitation":
                return <SanitationService />;
            case "stay":
                return <StayService />;
            case "water":
                return <WaterService />;
            case "travel":
                return <TravelService />;
            default:
                return null;
        }
    }

    return (
        <div className="container-services-page">
            <HeaderNav />
            {width < 1000 && <NavigationTabs activePage={setActivePage} />}
            
            <div className="service-page-contents">
                {page()}
            </div>
        </div>
    );
}