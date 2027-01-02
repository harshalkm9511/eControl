import axios from "axios"
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router";

import "./home.css"
import { AuthContext } from "../../../context.jsx"
import { topNavbar as HeaderNav } from "../../layout/warkari_layout";

export default () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    async function fetchData() {
        const response = await axios.get(`http://localhost:3000/api/warkari/toTemple/home/${user.tempId}`,
            {
                withCredentials: true
            }
        );
    }

    useEffect(() => {

        if (!user?.tempId) {
            return;
        }
        fetchData();
    }, [user]);

    let schedules = [
        {
            color: "red", content: "Aarti", time: "3:50"
        },
        {
            color: "blue", content: "Pujaa", time: "4:50"
        },
        {
            color: "green", content: "Prashaad", time: "5:50"
        }
    ]
    let count = 0;

    let quickNavs = [
        { caption: "Booking", cardClass: "bookingg", icon: "fa-solid fa-ticket", to: "booking" },
        { caption: "Donate", cardClass: "donation", icon: "fa-solid fa-hand-holding-dollar", to: "donation" },
        { caption: "Get Direction", cardClass: "direction", icon: "fa-solid fa-route btn",  },
        { caption: "Lost & Found", cardClass: "lostFound", icon: "fa-solid fa-person-circle-xmark", to: "lostFound" }
    ]

    function handleMouseMove(e) {
        const card = e.currentTarget;

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 4;
        const rotateX = ((centerY - y) / centerY) * 4;

        card.style.setProperty("--rotate-x", `${rotateX}deg`);
        card.style.setProperty("--rotate-y", `${rotateY}deg`);
    }

    function handleMouseLeave(e) {
        const card = e.currentTarget;

        card.style.setProperty("--rotate-x", "0deg");
        card.style.setProperty("--rotate-y", "0deg");
    }

    return (
        <>
            <HeaderNav />
            <div className="pop-up-container">
                <div className="popup-icon">
                    <i className="fa-solid fa-bullhorn"></i>
                </div>
                <p>Crowd high at Gate 3. Use Gate 1.</p>
            </div>

            <a
                className="live-video-container"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={() => navigate("liveVideo")}
            >
                <div className="live-video-upper-part">
                    <span id="live-video">LIVE</span>
                    <span id="crowd-status">Crowd : Medium</span>
                </div>
                <div className="live-video-lower-part">
                    <div>
                        <p id="live-darshan">Live darshan</p>
                        <p>Next aarti &bull; 5:30 AM</p>
                    </div>
                    <div>
                        <i className="fa-solid fa-arrow-trend-up"></i>
                    </div>
                </div>
            </a>

            <div className="booking-donation-direction-lostfound">
                {quickNavs.map((nv) => {
                    return (
                        <div
                            key={nv.cardClass}
                            className={nv.cardClass}
                            onClick={() => navigate(nv.to)}
                        >
                            <span id="quick-nav">
                                <i className={nv.icon}></i>
                            </span>
                            <span id="quick-nav-text">{nv.caption}</span>
                        </div>
                    )
                })}
            </div>

            {/* <p>Comming up</p> */}
            <div className="upcomming-schedule-container">
                <p id="comming-up">Coming up</p>
                <div className="upcomming-schedule-content">
                    {schedules.map((sch) => {
                        count++;
                        return (
                            <div key={sch.content}>
                                <span className="content-row">
                                    <div>&bull;&nbsp;&nbsp;{sch.content}</div>
                                    <div> {sch.time}</div>
                                </span>
                                {count < schedules.length ? <hr></hr> : null}
                                {window.innerWidth > 700 && count < schedules.length ? <div className="connect-line"></div> : null}
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    );
}