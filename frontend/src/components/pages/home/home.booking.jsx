import { useState, useContext } from "react"
import axios from "axios"
import "./home.booking.css"
import { AuthContext } from "../../../context.jsx"

async function handleSubmit(event, type, user) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    if (type === "darshan") {
        const darshan = {
            tempId: user.tempId,
            date: data.date,
            totalPilgrims: data.pilgrimsNo,
            mobile: data.phone,
            email: data.email,
            address: data.address
        }

        const result = await axios.post("http://localhost:3000/api/warkari/toTemple/darshan", darshan,
            {
                withCredentials: true
            }
        );
        console.log(result);

    } else if (type === "pooja") {
        const pooja = {
            tempId: user.tempId,
            date: data.date,
            totalPilgrims: data.pilgrimsNo,
            mobile: data.phone,
            email: data.email,
            address: data.address,
            typeOfPooja: data.poojaType
        }
        const result = await axios.post("http://localhost:3000/api/warkari/toTemple/pooja", pooja,
            {
                withCredentials: true
            }
        );
        console.log(result);
    }

}


function BookingOptions({ setType, type }) {
    return (
        <div className="type-options">
            <button type="button" className={type === "darshan" ? "selected-option" : null} onClick={() => setType("darshan")}>Darshan</button>
            <button type="button" className={type === "pooja" ? "selected-option" : null} onClick={() => setType("pooja")}>Pooja</button>
        </div>
    );
}

function DarshanForm({ setType, type }) {
    const { user } = useContext(AuthContext);
    return (
        <>
            <div className="heading-options">
                <h1>Book your darshan</h1>
                <BookingOptions setType={setType} type={type} activeType="darshan" />
            </div>

            <form onSubmit={(event) => handleSubmit(event, "darshan", user)} className="booking-form">
                <div className="booking-field">
                    <label className="booking-label" htmlFor="date"> Date of booking:</label>
                    <input className="booking-input" type="date" id="date" name="date" />
                </div>

                <div className="booking-field">
                    <label className="booking-label" htmlFor="pilgrims"> No. of pilgrims:</label>
                    <input className="booking-input" type="number" id="pilgrims" name="pilgrimsNo" />
                </div>

                <div className="booking-field">
                    <label className="booking-label" htmlFor="phone"> Mobile No. : </label>
                    <input className="booking-input" type="tel" id="phone" name="phone" />
                </div>

                <div className="booking-field">
                    <label className="booking-label" htmlFor="email"> Email:</label>
                    <input className="booking-input" type="email" id="email" name="email" />
                </div>

                <div className="booking-field">
                    <label className="booking-label" htmlFor="address"> Address: </label>
                    <input className="booking-input" type="text" id="address" name="address" />
                </div>
                <button id="btn-submit" className="booking-submit" type="submit"> Submit:</button>
            </form>
        </>
    );
}

function PoojaForm({ setType, type }) {
    const { user } = useContext(AuthContext);
    return (
        <>
            <div className="heading-options">
                <h1>Book your pooja</h1>
                <BookingOptions setType={setType} type={type} activeType="pooja" />
            </div>

            <form onSubmit={(event) => handleSubmit(event, "pooja", user)} className="booking-form">
                <div className="booking-field">
                    <label className="booking-label" htmlFor="date">  Date of booking</label>
                    <input className="booking-input" type="date" id="date" name="date" />
                </div>

                <div className="booking-field">
                    <label className="booking-label" htmlFor="pilgrims"> No. of pilgrims </label>
                    <input className="booking-input" type="number" id="pilgrims" name="pilgrimsNo" />
                </div>

                <div className="booking-field">
                    <label className="booking-label" htmlFor="phone"> Mobile No. </label>
                    <input className="booking-input" type="tel" id="phone" name="phone" />
                </div>

                <div className="booking-field">
                    <label className="booking-label" htmlFor="email">  Email</label>
                    <input className="booking-input" type="email" id="email" name="email" />
                </div>

                <div className="booking-field">
                    <label className="booking-label" htmlFor="address">Address</label>
                    <input className="booking-input" type="text" id="address" name="address" />
                </div>

                <div className="booking-field">
                    <label className="booking-label" htmlFor="poojaType">  Select pooja</label>
                    <select className="booking-select" name="poojaType" id="poojaType">
                        <option value="">Select pooja</option>
                        <option value="nityaPooja">Nitya pooja</option>
                        <option value="tulsiPooja">Tulsi archan</option>
                        <option value="padyaPooja">Padya pooja</option>
                        <option value="chandanPooja">Chandan uti</option>
                        <option value="mahanivedya">Maha nivedya</option>
                    </select>
                </div>

                <button id="btn-submit" className="booking-submit" type="submit">  Submit</button>
            </form>
        </>
    );
}

export default () => {
    const [type, setType] = useState("darshan");
    return (
        <>
            {type === "darshan" ? <DarshanForm setType={setType} type={type} /> : <PoojaForm setType={setType} type={type} />}
        </>
    );
}
