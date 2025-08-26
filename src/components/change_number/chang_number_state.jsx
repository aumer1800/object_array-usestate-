import { useState } from "react"

import './change.css'

export default function Number_state() {
    const original_number = 2600
    const [number, setNumber] = useState(original_number)
    //increment function
    const increment = () => {
        setNumber((previous_number) => previous_number + 1)

    }
    // decrement function
    const decrement = () => {
        setNumber((previous_number) => previous_number - 1)
    }
    //reset function
    const original = () => {
        setNumber((previous_number) => original_number)
    }
    return (
        <>

            <div className="number_card">
                <div className="text">
                    <h1>useState</h1>
                    <h2>Change number using useState</h2>
                </div>
                <div className="item">
                <h1>{number}</h1>
                </div>
                <div className="button_space">
                    <button onClick={decrement}>Remove 1</button>
                    <button onClick={original}>Reset</button>
                    <button onClick={increment}>Add 1</button>
                </div>
            </div>
        </>
    )
}