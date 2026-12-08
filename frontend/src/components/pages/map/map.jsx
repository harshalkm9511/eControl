import Map from "../../../utils/create-Map"
import MapFilters from "./map.filters"
import "./map.css"


export default () => {
    return (
        <div className="map-page-container">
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