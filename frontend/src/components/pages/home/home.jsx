import "./home.css"
import { topNavbar as HeaderNav } from "../../layout/warkari_layout";

export default () => {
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
    return (
        <div className="home-container">
            <HeaderNav/>
            <div className="pop-up-container">
                <div className="popup-icon">
                    <i class="fa-solid fa-bullhorn"></i>
                </div>
                <p>Crowd high at Gate 3. Use Gate 1.</p>
            </div>

            <div className="live-video-container">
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
                        <i class="fa-solid fa-arrow-trend-up"></i>
                    </div>
                </div>
            </div>

            <div className="booking-donation-direction-lostfound">
                <div className="booking">
                    <span id="quick-nav">
                        <i class="fa-solid fa-ticket"></i>
                    </span>
                    <span id="quick-nav-text">Booking</span>
                </div>

                <div className="donation">
                    <span id="quick-nav">
                        <i class="fa-solid fa-hand-holding-dollar"></i>
                    </span>
                    <span id="quick-nav-text">Donate</span>
                </div>

                <div className="direction">
                    <span id="quick-nav">
                        <i class="fa-solid fa-route btn "></i>
                    </span>
                    <span id="quick-nav-text">Get Direction</span>
                </div>

                <div className="lostFound">
                    <span id="quick-nav">
                        <i class="fa-solid fa-person-circle-xmark"></i>
                    </span>
                    <span id="quick-nav-text">Lost & Found</span>
                </div>
            </div>
            {/* <p>Comming up</p> */}
            <div className="upcomming-schedule-container">
                <p id="comming-up">Coming up</p>
                <div className="upcomming-schedule-content">
                    {schedules.map((sch) => {
                        count++;
                        return (
                            <>
                                <span className="content-row">
                                    {/* <div style={{ "height": "10px", "width": "10px", "backgroundColor": `${sch.color}`, "borderRadius":"50%" }}></div> */}
                                    <div>&bull;&nbsp;&nbsp;{sch.content}</div>
                                    <div> {sch.time}</div>
                                </span>
                                {count < schedules.length ? <hr></hr> : null}
                                {window.innerWidth > 700 && count < schedules.length  ? <div className="connect-line"></div> : null}
                            </>
                        )
                    })}
                </div>
            </div>
        </div>
    );
}