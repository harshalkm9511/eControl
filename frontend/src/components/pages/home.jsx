import "./home.css"

export default () => {
    return (
        <div className="home-container">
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
                        <i class= "fa-solid fa-route btn "></i>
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

            <div className="upcomming-schedule-container">
                <h3>Aarti 3:50</h3>
                <h3>Pujaa 4:00</h3>
                <h3>Prashaad distribution 9:00</h3>
            </div>
            <p className="update-timing">
                Updated 10:42 &bull; Zone B
            </p>
        </div>
    );
}