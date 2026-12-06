// import Signup from "./components/authentication/authentication_signup.jsx"
// import { BrowserRouter, Routes, Route } from "react-router"
// import Signin from "./components/authentication/authentication_signin.jsx"
// import Home from "./components/pages/home/home.jsx"
// import Services from "./components/pages/service/services.jsx"
// import Emergency from "./components/pages/emergency/emergency.jsx"
// import Map from "./components/pages/map/map.jsx"
// import Notification from "./components/pages/notification/notification.jsx"
// import Layout from "./components/layout/warkari_layout.jsx"
import Routers from "./routes"
export default () => {
    return (
        <>
            {/* <Routes>
                <Route path="/" element={<Layout />} >
                    <Route index element={<Signup />} />
                    <Route path="/signin" element={<Signin />} />
                </Route>

                <Route path="/warkari" element={<Layout />} >
                    <Route path="/warkari" element={<Home />} ></Route>
                    <Route path="/warkari/services" element={<Services />} ></Route>
                    <Route path="/warkari/emergency" element={<Emergency />} ></Route>
                    <Route path="/warkari/map" element={<Map />} ></Route>
                    <Route path="/warkari/notification" element={<Notification />} ></Route>
                </Route>
            </Routes> */}
            <Routers/>
            

        </>
    );
}