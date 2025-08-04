// onChange = event handler used primarily w 4 elements
//              ex, <input> <textarea> <select> <radio>
//              triggers a function everytime the value of the input changes
import React, {useState} from "react"

function MyComponent2(){

    const [name, setName] = useState("Guest")
    const [quantity, setQuantity] = useState(1)
    const [comment, setComment] = useState("")
    const [payment, setPayment] = useState("")
    const [shipping, setShipping] = useState("Delivery")

    function handleNameChange(event){
        setName(event.target.value)
    }

    function handleQuantityChange(event){
        setQuantity(event.target.value)
    }

    function handleCommentChange(event){
        setComment(event.target.value)
    }

    function handlePaymentChange(event){
        setPayment(event.target.value)
    }

    function handleShippingChange(event){
        setShipping(event.target.value)
    }
    return (
      <div>
        {/* input */}
        <input type="text" value={name} onChange={handleNameChange} />
        <p>Name: {name}</p>

        <input type="number" value={quantity} onChange={handleQuantityChange} />
        <p>Quantity: {quantity}</p>

        {/* textarea */}
        <textarea
          type="text"
          value={comment}
          onChange={handleCommentChange}
          placeholder="Enter delivery instructions"
        />
        <p>Comment: {comment}</p>

        {/* dropdown button */}
        <select name="" id="" value={payment} onChange={handlePaymentChange}>
          <option value="">Select an option</option>
          <option value="Visa">Visa</option>
          <option value="Mastercard">Mastercard</option>
          <option value="Giftcard">Giftcard</option>
        </select>
        <p>Payment : {payment}</p>

        {/* radio */}
        <label htmlFor="">
          <input
            type="radio"
            value="Pick up"
            // bawah ni to check true or false
            checked={shipping === "Pick Up"}
            //kalau true:
            onChange={handleShippingChange}
          />
          Pick Up
        </label><br />
        <label htmlFor="">
            <input type="radio" value="Delivery"
            checked={shipping === "Delivery"}
            onChange={handleShippingChange}
            />Delivery

        </label>
        <p>Shipping = {shipping}</p>
      </div>
    );
}
export default MyComponent2