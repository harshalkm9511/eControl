import Map from "../../../utils/create-Map"
import MapFilters from "./map.filters"
import "./map.css"
import { topNavbar as HeaderNav } from "../../layout/warkari_layout";

export default () => {
    return (
        <div className="map-page-container">
            <HeaderNav/>
            <div className="map-filters">
                <MapFilters/>
            </div>

            <div className="main-map-container">
                <Map/>
            </div>

            <div className="map-content-details">
                <span>this the map content details</span>
            </div>
        </div>
    );
}