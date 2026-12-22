import "./emergency.css"
import { useState } from "react"
import Navigation from "./components/navigation"
import Content from "./components/content"
import { topNavbar as HeaderNav } from "../../layout/warkari_layout";

export default () => {
    return (
        <>
            <HeaderNav/>
            <Navigation />
            <Content />
        </>
    );
}