import { useState } from "react"
import './array.css'
export default function Array() {

    const [marks, setMarks] = useState([65, 56, 49, 62, 72, 39, 59])
    const Add_Marks = () => {
        setMarks(
            [...marks, 44]
        )
    }
    return (

        <>
            <div className="array_card">
                <div className="text">
                    <h1>useState</h1>
                    <h2>Add number using useState without changing original Array</h2>
                </div>
                <div className="item">
                    {
                        marks.map((mark) => (
                            <h1>{mark}</h1>
                        ))
                    }
                </div>
                <button onClick={Add_Marks}>Add Marks</button>
            </div>
        </>
    )
}