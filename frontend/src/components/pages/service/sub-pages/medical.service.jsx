import "./medical.service.css"
import { useState } from "react"
export default () => {
    let [activeTile, setActiveTile] = useState("injury");
    let context = {
        injury: {
            caption: "Injury",
            steps: ["Wash the wound with clean water. Press a clean cloth firmly on any bleeding for 5 minutes.",
                "Cover the wound with a clean dressing. If it's a limb, keep it still and raised.",
                "Show the wound to the medical camp staff."
            ],
            warning: "Call 108 if bleeding soaks through the cloth, a limb looks bent or can't move, or the person feels faint."
        },
        fever: {
            caption: "Fever",
            steps: ["Rest in a cool, shaded place.",
                "Sip water or ORS slowly and often.",
                "Visit the medical camp for a check. Don't take any medicine unless a doctor advises it."
            ],
            warning: "Call 108 if the fever stays very high, the person is confused, has a stiff neck or a fit, or has chest pain or trouble breathing."
        },
        dizziness: {
            caption: "Dissiness or heat",
            steps: ["Move to shade and sit down. Don't keep walking.",
                "Sip water or ORS slowly. Avoid tea, coffee, and alcohol.",
                "Loosen tight clothing. Cool your face and neck with water."
            ],
            warning: "Call 108 if you faint, feel confused, vomit, or don't feel better within 15 minutes."
        },
        stomach: {
            caption: "Stomach",
            steps: ["Sip ORS slowly, a little at a time. Keep drinking even if you vomit.",
                "When you can eat, choose plain food such as rice or bananas. Avoid oily and spicy food.",
                "Wash your hands before eating, and drink only clean water."
            ],
            warning: "Call 108 if there is blood in vomit or stool, the person hasn't passed urine for 8 hours, or they can't keep any fluid down."
        },
        feet: {
            caption: "Feet or blisters",
            steps: ["Stop walking and rest your feet.",
                "Clean the area with clean water and dry it gently. Don't pop blisters. Cover them with a clean dressing.",
                "Put on dry socks and comfortable footwear."
            ],
            warning: "Go to the medical camp now if the foot becomes numb, very swollen, or red, or smells bad, or the person has a fever."
        },
        not_sure: {
            caption: "Not sure",
            steps: ["Is the person awake and breathing normally?",
                "Is there heavy bleeding, chest pain, or a serious injury?",
                "If both answers are 'yes', call 108 now. Otherwise, go to the nearest medical camp and show them this screen."
            ],
            warning: "Call 108 now if the person is not awake, can't breathe normally, or has heavy bleeding."
        }
    }

    const steps = [
        "Carry a full water bottle. Refill it at water points.",
        "Sip water every 15 minutes, even when you aren't thirsty.",
        "Walk early or in the evening. Rest in shade from 11 AM to 4 PM.",
        "Rest for 5 minutes every hour.",
        "Carry ORS packets. Avoid tea, coffee, and alcohol.",
        "Check on elderly people and children often."
    ];

    return (
        <div className="medical-page-container">
            <div className="medical-emergency-buttons-container">
                <button id="ambulance-108"><i className="fa-solid fa-truck-medical"></i>&nbsp; Call 108</button>
                <button id="general-emergency"><i className="fa-solid fa-phone"></i>&nbsp; Call 112</button>
            </div>

            <div className="medical-middle-content-grid">
                <div className="medical-item-choice-card">
                    <div className="medical-grid-name">
                        <span>What's the issue</span>
                    </div>
                    <div className="medical-choices-tile-container">

                        <button className="medical-choice-tile" onClick={() => setActiveTile("injury")}>
                            <i className="fa-solid fa-bandage"></i>
                            <span id="choice-tile-caption">Injury</span>
                        </button>

                        <button className="medical-choice-tile" onClick={() => setActiveTile("fever")}>
                            <i className="fa-solid fa-thermometer"></i>
                            <span id="choice-tile-caption">Fever</span>
                        </button>

                        <button className="medical-choice-tile" onClick={() => setActiveTile("dizziness")}>
                            <i className="fa-regular fa-face-dizzy"></i>
                            <span id="choice-tile-caption">Dizziness</span>
                        </button>

                        <button className="medical-choice-tile" onClick={() => setActiveTile("stomach")}>
                            <i className="fa-solid fa-stethoscope"></i>
                            <span id="choice-tile-caption">Stomach</span>
                        </button>

                        <button className="medical-choice-tile" onClick={() => setActiveTile("feet")}>
                            <i className="fa-solid fa-socks"></i>
                            <span id="choice-tile-caption">Feet</span>
                        </button>

                        <button className="medical-choice-tile" onClick={() => setActiveTile("not_sure")}>
                            <i className="fa-regular fa-circle-question"></i>
                            <span id="choice-tile-caption">Not sure</span>
                        </button>

                    </div>
                </div>

                <div className="medical-choice-card-result">
                    <p id="choice-result-caption">{context[activeTile].caption}</p>
                    <div className="steps-list">
                        <ol>
                            {context[activeTile].steps.map((stp) => {
                                return (
                                    <li>{stp}</li>
                                );
                            })}
                        </ol>
                    </div>
                    {/* <p id="result-warning">{context[activeTile].warning}</p> */}
                    <button id="result-ambulance-108"><i className="fa-solid fa-truck-medical"></i>&nbsp; Call nearest camp</button>
                    <button id="result-camp-btn"><i className="fa-solid fa-location-dot"></i>&nbsp; Find nearest camp</button>
                </div>

                <div className="hospital-card-container">
                    <p id="hosp-ref-cap">Hospital referral</p>
                    <div className="hosp-ref-cont">
                        <div id="icon"><i className="fa-regular fa-hospital"></i></div>
                        <span id="text">
                            <p id="hosp-cap-1">Nearest hospital</p>
                            <p id="hosp-cap-2">Emergency care &bull; 24 hours</p>
                        </span>
                        <div id="dir-btn"><i className="fa-solid fa-route"></i></div>
                    </div>
                </div>

                <details className="heat-hydration-card" open>
                    <summary className="heat-card-header">
                        <div className="heat-header-icon">
                            <i className="fa-solid fa-droplet"></i>
                        </div>

                        <div className="heat-header-text">
                            <h3>Heat and hydration</h3>
                            <p>6 tips for the walk</p>
                        </div>

                        <div className="heat-toggle-btn">
                            <i className="fa-solid fa-chevron-up"></i>
                        </div>
                    </summary>

                    <div className="heat-card-content">
                        <ol className="heat-steps-list">
                            {steps.map((step, index) => (
                                <li key={index}>{step}</li>
                            ))}
                        </ol>

                        <div className="heat-warning-container">
                            <div className="heat-warning-heading">
                                <i className="fa-solid fa-triangle-exclamation"></i>
                                <strong>Warning signs</strong>
                            </div>
                            <div className="heat-warning-item">
                                <i className="fa-solid fa-droplet"></i>
                                <p>
                                    <strong>Dehydration:</strong> dark urine,
                                    dry mouth. Sip ORS.
                                </p>
                            </div>
                            <div className="heat-warning-item">
                                <i className="fa-solid fa-temperature-high"></i>
                                <p>
                                    <strong>Heat exhaustion:</strong> heavy sweating,
                                    headache. Move to shade.
                                </p>
                            </div>
                            <div className="heat-stroke-alert">
                                <i className="fa-solid fa-truck-medical"></i>
                                <p>
                                    <strong>Heat stroke:</strong> confusion or fainting.
                                    Call 108 now.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="heat-card-footer">
                        <span>Approved by medical team</span>
                    </div>
                </details>
            </div>

            <p id="decleration-text">
                This app gives first-aid steps and directions. It dose not replace medical advice.
            </p>
        </div>
    )
}