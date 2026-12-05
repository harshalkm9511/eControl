import "./servises.tabs.css"

export default () => {
    let content = [
        { icon: "fa-solid fa-place-of-worship temple", label: "Temple" },
        { icon: "fa-solid fa-pills medicall", label: "Medical" },
        { icon: "fa-solid fa-utensils food", label: "Food" },
        { icon: "fa-solid fa-bed stay", label: "Stay" },
        { icon: "fa-solid fa-restroom sanitation", label: "Sanitation" },
        { icon: "fa-solid fa-droplet water", label: "Water" },
        { icon: "fa-solid fa-bus travel", label: "Travel" },
        { icon: "fa-solid fa-shield-halved police", label: "Police" }
    ];
<i class=""></i>
    return (
        < div className="container-services" >

            {content.map((ct) => {
                return (
                    <div className="tab">
                        <div className="tab-icon">
                            <i class={ct.icon}></i>
                        </div>
                        <span id="tab-label">{ct.label}</span>
                    </div>
                )
            })}

        </div >
    );
}