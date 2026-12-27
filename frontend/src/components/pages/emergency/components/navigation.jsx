import "./navigation.css"
import "../../../../../public/police-image.jpg"

export default () => {
    return (
        <div className="emergency-cards-container">

            <div className="police">
                <i className="fa-solid fa-shield-halved"></i>
                <div className="cards-medical-main">
                    <p><b>Police <br /> Camp</b></p>
                    <p>300 m away</p>
                </div>
                <button>
                    <i className="fa-solid fa-route btn"></i>&nbsp;
                    Direction
                </button>
            </div>
            <hr />
            <div className="medical">
                <i className="fa-solid fa-briefcase-medical"></i>
                <div className="cards-medical-main">
                    <p><b>Medical <br /> Camp</b></p>
                    <p>800 m away</p>
                </div>
                <button>
                    <i className="fa-solid fa-route btn"></i>&nbsp;
                    Direction
                </button>
            </div>
        </div>
    );
}