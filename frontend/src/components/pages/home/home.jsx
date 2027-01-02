import { Outlet } from "react-router";
import "./home.css"

import HomePage from "./home.main-content.jsx"

export default () => {

    return (
        <div className="home-container">
            <Outlet/>
        </div>
    );
}