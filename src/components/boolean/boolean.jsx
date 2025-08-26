import { useState } from "react"
import './boolean.css'
export default function Bool() {
    const [married, setMarried] = useState(true)
    const check_status = () => {
        if (married) {
            setMarried(false)
        }
        else {
            setMarried(true)
        }
    }
    return (
        <>
            <div className="card bool_card">
                <div className="text">
                    <h1>useState</h1>
                    <h2>Change Status using useState</h2>
                </div>
                <div className="item">
                    <h1 style={{ color: married ? 'green' : 'red' }}>{married ? 'Person is Married' : "Unmarried Person"}</h1>
                </div>
                <button onClick={check_status}>Change Status</button>
            </div>
        </>
    )
}