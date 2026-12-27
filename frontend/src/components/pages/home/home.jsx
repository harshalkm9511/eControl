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

    let quickNavs = [
        { caption: "Booking", cardClass: "bookingg", icon: "fa-solid fa-ticket" },
        { caption: "Donate", cardClass: "donation", icon: "fa-solid fa-hand-holding-dollar" },
        { caption: "Get Direction", cardClass: "direction", icon: "fa-solid fa-route btn" },
        { caption: "Lost & Found", cardClass: "lostFound", icon: "fa-solid fa-person-circle-xmark" }
    ]

    return (
        <div className="home-container">
            <HeaderNav />
            <div className="pop-up-container">
                <div className="popup-icon">
                    <i className="fa-solid fa-bullhorn"></i>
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
                        <i className="fa-solid fa-arrow-trend-up"></i>
                    </div>
                </div>
            </div>

            <div className="booking-donation-direction-lostfound">
                {quickNavs.map((nv) => {
                    return (
                        <div key={nv.cardClass} className={nv.cardClass}>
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
        </div>
    );
}




// import "./home.css"

// export default () => {
//     let schedules = [
//         {
//             color: "red", content: "Aarti", time: "3:50"
//         },
//         {
//             color: "blue", content: "Pujaa", time: "4:50"
//         },
//         {
//             color: "green", content: "Prashaad", time: "5:50"
//         }
//     ]
//     let count = 0;

//     let quickNavs = [
//         { caption: "Booking", cardClass: "booking", icon: "fa-solid fa-ticket" },
//         { caption: "Donate", cardClass: "donation", icon: "fa-solid fa-hand-holding-dollar" },
//         { caption: "Get Direction", cardClass: "direction", icon: "fa-solid fa-route btn" },
//         { caption: "Lost & Found", cardClass: "lostFound", icon: "fa-solid fa-person-circle-xmark" }
//     ]

//     return (
//         <div className="home-container">
//             <div className="pop-up-container">
//                 <div className="popup-icon">
//                     <i class="fa-solid fa-bullhorn"></i>
//                 </div>
//                 <p>Crowd high at Gate 3. Use Gate 1.</p>
//             </div>

//             <div className="live-video-container">
//                 <div className="live-video-upper-part">
//                     <span id="live-video">LIVE</span>
//                     <span id="crowd-status">Crowd : Medium</span>
//                 </div>
//                 <div className="live-video-lower-part">
//                     <div>
//                         <p id="live-darshan">Live darshan</p>
//                         <p>Next aarti &bull; 5:30 AM</p>
//                     </div>
//                     <div>
//                         <i class="fa-solid fa-arrow-trend-up"></i>
//                     </div>
//                 </div>
//             </div>

//             <div className="booking-donation-direction-lostfound">
//                 {quickNavs.map((nv) => {
//                     <div className={nv.cardClass}>
//                         <span id="quick-nav">
//                             <i class={nv.icon}></i>
//                         </span>
//                         <span id="quick-nav-text">{nv.caption}</span>
//                     </div>
//                 })}
//             </div>

//             {/* <p>Comming up</p> */}
//             <div className="upcomming-schedule-container">
//                 <p id="comming-up">Coming up</p>
//                 <div className="upcomming-schedule-content">
//                     {schedules.map((sch) => {
//                         count++;
//                         return (
//                             <>
//                                 <span className="content-row">
//                                     <div>&bull;&nbsp;&nbsp;{sch.content}</div>
//                                     <div> {sch.time}</div>
//                                 </span>
//                                 {count < schedules.length ? <hr></hr> : null}
//                                 {window.innerWidth > 700 && count < schedules.length ? <div className="connect-line"></div> : null}
//                             </>
//                         )
//                     })}
//                 </div>
//             </div>
//         </div>
//     );
// }