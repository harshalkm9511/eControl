import { useState } from "react"
import "./home.donation.css"

export default () => {
    const [type, setType] = useState("darshan");
    return (
        <>
            <div className="heading-options">
                <h1>Your donation will help us</h1>
            </div>
            <form className="booking-form">


                <div className="booking-field">
                    <label className="booking-label" htmlFor="poojaType"> Purpose of donation</label>
                    <select className="booking-select" name="poojaType" id="poojaType">
                        <option value="">Select purpose</option>
                        <option value="general">General</option>
                        <option value="annaChatra">Anna Chatra</option>
                        <option value="goshala">Goshala</option>
                        <option value="chandanPooja">Anaath aashram</option>
                        <option value="mahanivedya">Vrudhha aashram</option>
                    </select>
                </div>

                <div id="radio-btn" className="booking-field">
                    <label>
                        <input
                            type="radio"
                            name="doonerType"
                            value="individual"
                        />
                        Individual
                    </label>

                    <label>
                        <input
                            type="radio"
                            name="doonerType"
                            value="organisational"
                        />
                        Organisational
                    </label>
                </div>

                <div className="booking-field">
                    <label className="booking-label" htmlFor="pilgrims">Amount</label>
                    <input className="booking-input" type="number" id="pilgrims" />
                </div>

                <div className="booking-field">
                    <label className="booking-label" htmlFor="phone"> Mobile No. </label>
                    <input className="booking-input" type="tel" id="phone" />
                </div>

                <div className="booking-field">
                    <label className="booking-label" htmlFor="email">  Email</label>
                    <input className="booking-input" type="email" id="email" />
                </div>

                <div className="booking-field">
                    <label className="booking-label" htmlFor="address">Address</label>
                    <input className="booking-input" type="text" id="address" />
                </div>



                <button id="btn-submit" className="booking-submit" type="submit">  Submit</button>
            </form>
        </>
    );
}
