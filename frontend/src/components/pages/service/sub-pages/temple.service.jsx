import "./temple.Service.css"
export default () => {
    let schedules = [
        {
            color: "red", content: "Aarti", time: "3:50", activeSchedule: "active-schedule"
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
        <div className="temple-page-container">

            <div className="temple-live-status">
                <div className="temple-status-block block-1">
                    <p id="status-label">DARSHAN STATUS</p>
                    <p id="status-content-label">
                        <i className="fa-regular fa-circle-check"></i>&nbsp;
                        <span><b>Open</b></span>
                    </p>
                </div>

                <div className="temple-status-block block-2">
                    <p id="status-label">
                        <i className="fa-solid fa-hourglass"></i>&nbsp;
                        <span>WAIT</span>
                    </p>
                    <p id="status-content-label"><b>About 40 min</b></p>
                </div>

                <div className="temple-status-block block-3">
                    <p id="status-label">
                        <i className="fa-regular fa-calendar-days"></i>&nbsp;
                        <span>NEXT EVENT</span>
                    </p>
                    <p id="status-content-label"><b>Aarti</b> 5:30 AM</p>
                </div>

                <div className="temple-status-block block-4">
                    <p id="status-label">
                        <i className="fa-regular fa-clock"></i>&nbsp;
                        <span>UPDATED</span>
                    </p>
                    <p id="status-content-label"><b>10:42 AM</b></p>
                </div>

                <div className="temple-status-block block-5">
                    <i className="fa-solid fa-bullhorn"></i>&nbsp;&nbsp;
                    <span><b>Gate 3 closed until 12:00</b>. Use gate 1 for darshan</span>
                </div>
            </div>

            <div className="temple-live-darshan">
                <div className="live-video-card">
                    <span id="live-card-btn">LIVE</span>
                    <div id="temple-live-player">
                        <i className="fa-solid fa-play"></i>
                    </div>
                </div>
                <div>
                    <p><b>Live Darshan</b></p>
                    <p>Next aarti 5:30 AM</p>
                </div>
                <button>Watch&nbsp;<i className="fa-solid fa-arrow-right-long"></i></button>
            </div>

            <div className="temple-actions">
                <div className="temple-action-cards"><span className="temple-action-icons"><i className="fa-solid fa-place-of-worship"></i></span><p>Darshan</p></div>
                <div className="temple-action-cards"><span className="temple-action-icons"><i className="fa-solid fa-fire-flame-curved"></i></span><p>Pujaa</p></div>
                <div className="temple-action-cards"><span className="temple-action-icons"><i className="fa-solid fa-hand-holding-dollar"></i></span><p>Donate</p></div>
            </div>

            <div className="temple-rest-elmt-grid">
                <div className="temple-upcomming-schedule-content">
                    <p id="temple-comming-up">Coming up</p>
                    {schedules.map((sch) => {
                        count++;
                        return (
                            <>
                                <span className="temple-content-row" id={sch.activeSchedule}>
                                    {/* <div style={{ "height": "10px", "width": "10px", "backgroundColor": `${sch.color}`, "borderRadius":"50%" }}></div> */}
                                    <div>&bull;&nbsp;&nbsp;{sch.content}</div>
                                    <div> {sch.time}</div>
                                </span>
                                {window.innerWidth > 700 && count < schedules.length ? <div className="temple-connect-line"></div> : null}
                            </>
                        )
                    })}
                </div>

                <div className="temple-path-recommendation-card">
                    <div className="recommendation-card-row-1">
                        <div id="recommendation-map-icon"><i className="fa-solid fa-location-dot"></i></div>
                        <span>
                            <span id="recommendation-icon-label"><b>Recommendation gate</b></span><br />
                            <span>Gate 1, about 300 m you</span>
                        </span>
                    </div>
                    <button className="recommendation-card-row-2">
                        <span><i className="fa-solid fa-route"></i> Get direction</span>
                    </button>
                </div>

                <div className="temple-rules-container">
                    <details className="details-container">
                        <summary>
                            <div className="rules-icon">
                                <i className="fa-solid fa-scroll"></i>
                            </div>
                            <span id="rules-text">
                                Rules and guidelines
                            </span>
                        </summary>
                        <div className="rules-content">
                            <ul>
                                <li>Remove footwear at the shoe counter before entering.</li>
                                <li>Leave bags, food, and sharp items at the counter or locker.</li>
                                <li>Dress modestly, as per the temple's dress guidance.</li>
                                <li>Keep phones on silent. Photograph only where permitted.</li>
                                <li>Stay quiet during aarti and rituals, and don't block the path.</li>
                                <li>Use your assigned gate and keep moving in the queue.</li>
                                <li>Keep children close. Use the assistance lane if needed.</li>
                                <li>Follow the instructions of temple staff and volunteers.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div className="help-desk-container">
                    <div className="Help-desk-content">
                        <div className="icon-headset">
                            <i className="fa-solid fa-headset"></i>
                        </div>
                        <span id="help-caption"> Temple help desk</span>
                        <button><i className="fa-solid fa-phone"></i>&nbsp; Call</button>

                    </div>
                    <hr />
                    <div className="help-desk-examples">
                        <span>Someone missing from your group ?</span>
                        <span id="makeItGreen"><b>Lost someone ? Report</b></span>
                    </div>
                </div>
            </div>
        </div>
    )
}