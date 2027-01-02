import Signup from "./components/pages/authentication/authentication_signup.jsx"
import { BrowserRouter, Routes, Route } from "react-router"
import Signin from "./components/pages/authentication/authentication_signin.jsx"
import Home from "./components/pages/home/home.jsx"
import Services from "./components/pages/service/services.jsx"
import Emergency from "./components/pages/emergency/emergency.jsx"
import Map from "./components/pages/map/map.jsx"
import Notification from "./components/pages/notification/notification.jsx"
import { layout as Layout } from "./components/layout/warkari_layout.jsx"

import TempleService from "./components/pages/service/sub-pages/temple.service.jsx"
import MedicalService from "./components/pages/service/./sub-pages/medical.service"
import FoodService from "./components/pages/service/./sub-pages/food.service"
import PoliceService from "./components/pages/service/./sub-pages/police.service"
import SanitationService from "./components/pages/service/./sub-pages/sanitation.service"
import StayService from "./components/pages/service/./sub-pages/stay.service"
import WaterService from "./components/pages/service/./sub-pages/water.service"
import TravelService from "./components/pages/service/./sub-pages/travel.service"
import HomePage from "./components/pages/home/home.main-content.jsx"
import DonationPage from "./components/pages/home/home.donation.jsx"
import LiveVideo from "./components/pages/home/home.liveVideo.jsx"
import BookingPage from "./components/pages/home/home.booking.jsx"
import LostFoundPage from "./components/pages/home/home.lost_found.jsx"

export default () => {
    return (
        <>
            <Routes>
                <Route path="/" element={<Layout />} >
                    <Route index element={<Signup />} />
                    <Route path="/signin" element={<Signin />} />
                </Route>

                <Route path="/warkari" element={<Layout />} >

                    <Route path="/warkari" element={<Home />} >
                        <Route index element={<HomePage />}></Route>
                        <Route path="donation" element={<DonationPage />}></Route>
                        <Route path="liveVideo" element={<LiveVideo />}></Route>
                        <Route path="Booking" element={<BookingPage />}></Route>
                        <Route path="LostFound" element={<LostFoundPage />}></Route>
                    </Route>

                    <Route path="temple" element={<TempleService />}></Route>
                    <Route path="medical" element={<MedicalService />}></Route>
                    <Route path="food" element={<FoodService />}></Route>
                    <Route path="police" element={<PoliceService />}></Route>
                    <Route path="sanitation" element={<SanitationService />}></Route>
                    <Route path="stay" element={<StayService />}></Route>
                    <Route path="water" element={<WaterService />}></Route>
                    <Route path="travel" element={<TravelService />}></Route>
                    <Route path="/warkari/services" element={<Services />} > </Route>
                    <Route path="/warkari/emergency" element={<Emergency />} ></Route>
                    <Route path="/warkari/map" element={<Map />} ></Route>
                    <Route path="/warkari/notification" element={<Notification />} ></Route>
                </Route>

                <Route>

                </Route>

            </Routes>
        </>
    );
}