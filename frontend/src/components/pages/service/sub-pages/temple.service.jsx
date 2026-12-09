import "./temple.Service.css"
export default () => {
    return (
        <div className="temple-page-container">

            <div className="temple-live-status">
                <div className="temple-status-block block-1">
                    <p id="status-label">DARSHAN STATUS</p>
                    <p id="status-content-label">
                        <i class="fa-regular fa-circle-check"></i>&nbsp;
                        <span><b>Open</b></span>
                    </p>
                </div>

                <div className="temple-status-block block-2">
                    <p id="status-label">
                        <i class="fa-solid fa-hourglass"></i>&nbsp;
                        <span>WAIT</span>
                    </p>
                    <p id="status-content-label"><b>About 40 min</b></p>
                </div>

                <div className="temple-status-block block-3">
                    <p id="status-label">
                        <i class="fa-regular fa-calendar-days"></i>&nbsp;
                        <span>NEXT EVENT</span>
                    </p>
                    <p id="status-content-label"><b>Aarti</b> 5:30 AM</p>
                </div>

                <div className="temple-status-block block-4">
                    <p id="status-label">
                        <i class="fa-regular fa-clock"></i>&nbsp;
                        <span>UPDATED</span>
                    </p>
                    <p id="status-content-label"><b>10:42 AM</b></p>
                </div>

                <div className="temple-status-block block-5">
                    <i class="fa-solid fa-bullhorn"></i>&nbsp;&nbsp;
                    <span><b>Gate 3 closed until 12:00</b>. Use gate 1 for darshan</span>
                </div>
            </div>

            <div className="temple-live-darshan">
                <div className="live-video-card">
                    <span id="live-card-btn">LIVE</span>
                    <div id="temple-live-player">
                        <i class="fa-solid fa-play"></i>
                    </div>
                </div>
                <div>
                    <p><b>Live Darshan</b></p>
                    <p>Next aarti 5:30 AM</p>
                </div>
                <button>Watch&nbsp;<i class="fa-solid fa-arrow-right-long"></i></button>
            </div>

            <div className="temple-actions">
                <div className="temple-action-cards"><span className="temple-action-icons"><i class="fa-solid fa-place-of-worship"></i></span><p>Darshan</p></div>
                <div className="temple-action-cards"><span className="temple-action-icons"><i class="fa-solid fa-fire-flame-curved"></i></span><p>Pujaa</p></div>
                <div className="temple-action-cards"><span className="temple-action-icons"><i class="fa-solid fa-hand-holding-dollar"></i></span><p>Donate</p></div>
            </div>
            <div className="temple-rest-elmt-scroll"></div>
        </div>
    )
}