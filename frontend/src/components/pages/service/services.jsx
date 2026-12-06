import { Outlet } from "react-router";
import "./services.css"

export default () => {
    return (
        <div className="container-services-page">
            <Outlet></Outlet>
        </div>
    );
}