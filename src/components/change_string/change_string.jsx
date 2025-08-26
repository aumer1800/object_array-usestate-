import { useState } from "react"
import './changestring.css'
export default function String_State() {
    const word = 'Umer'
    const [new_word, setNew] = useState(word)
    const change_string = () => {
        setNew((previous_word) => previous_word = 'Ali')
    }

    return (
        <>
            <div className="string_card">
                <div className="text">
                    <h1>useState</h1>
                    <h2>Change string using useState</h2>
                </div>
                <div className="item">
                    <h1>{new_word}</h1>
                </div>
                <button onClick={change_string}>Change Name</button>
            </div>
        </>
    )
}