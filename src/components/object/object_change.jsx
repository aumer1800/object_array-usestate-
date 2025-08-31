import { useState } from "react"

// import './object.css'
export default function Object_change() {


    const [Product, setDetails] = useState({
        Id: 'As1221',
        Name: 'Cold_Drink',
        Price: 160,
        Quantity: 22
    })

    const Buy_item = () => {
        if (Product.Quantity >= 1) {  // check that quantity is greater than 0
            const newQuantity = Product.Quantity - 1


            setDetails({
                ...Product, Quantity: newQuantity   // this says that we make copy of object tht help us in updating our UI
                // use of spread method:it makes copy of object
            })

        } // end of if statement


    }

    return (
        <>
            <div className="object_card">
                <div className="text">
                    <h1>useState</h1>
                    <h2>Buy Items using useState and update the Object</h2>
                </div>
                <div className="item">
                    <h2>ID:{Product.Id}</h2>
                    <h2>Name:{Product.Name}</h2>
                    <h2>Price:{Product.Price}</h2>
                    <h2>Quantity:{Product.Quantity}</h2>
                </div>
                {/*else statement*/}
                {Product.Quantity >= 1 ? // ? says if and : says else
                    (<button onClick={Buy_item}>Buy Item</button>)
                    : (<p style={{ color: 'red', fontWeight: "bold" }}>Out Of Stock</p>)}
                {/*end of else statement */}
            </div>
        </>
    )
}

