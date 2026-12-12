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

    return (
        <div className="medical-page-container">
            <div className="medical-emergency-buttons-container">
                <button id="ambulance-108"><i class="fa-solid fa-truck-medical"></i>&nbsp; Call 108</button>
                <button id="general-emergency"><i class="fa-solid fa-phone"></i>&nbsp; Call 112</button>
            </div>

            {/* <div className="medical-middle-content-grid"> */}
            <div className="medical-item-choice-card">
                <div className="medical-grid-name">
                    <span>What's the issue</span>
                </div>
                <div className="medical-choices-tile-container">

                    <button className="medical-choice-tile" onClick={()=> setActiveTile("injury")}>
                        <i class="fa-solid fa-bandage"></i>
                        <span id="choice-tile-caption">Injury</span>
                    </button>

                    <button className="medical-choice-tile" onClick={()=> setActiveTile("fever")}>
                        <i class="fa-solid fa-thermometer"></i>
                        <span id="choice-tile-caption">Fever</span>
                    </button>

                    <button className="medical-choice-tile" onClick={()=> setActiveTile("dizziness")}>
                        <i class="fa-regular fa-face-dizzy"></i>
                        <span id="choice-tile-caption">Dizziness</span>
                    </button>

                    <button className="medical-choice-tile" onClick={()=> setActiveTile("stomach")}>
                        <i class="fa-solid fa-stethoscope"></i>
                        <span id="choice-tile-caption">Stomach</span>
                    </button>

                    <button className="medical-choice-tile" onClick={()=> setActiveTile("feet")}>
                        <i class="fa-solid fa-socks"></i>
                        <span id="choice-tile-caption">Feet</span>
                    </button>

                    <button className="medical-choice-tile" onClick={()=> setActiveTile("not_sure")}>
                        <i class="fa-regular fa-circle-question"></i>
                        <span id="choice-tile-caption">Not sure</span>
                    </button>

                </div>
            </div>

            <div className="medical-choice-card-result">
                <p>{context[activeTile].caption}</p>
                <div>
                    <ol>
                        {context[activeTile].steps.map((stp) =>{
                            return (
                                <li>{stp}</li>
                            );
                        })}
                    </ol>
                </div>
                <p>{context[activeTile].warning}</p>
                <div></div>
                <div></div>
            </div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            {/* </div> */}

            <div></div>
        </div>
    )
}