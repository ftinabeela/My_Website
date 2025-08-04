import React, { useState } from "react"

function MyComponent(){

    const [name, setName] = useState("Guest")
    const [age, increaseAge] = useState(0);
    const [isEmployed, setIsEmployed] = useState("No")

    const updateName = () => {
        setName("Fatin")
    }

    const increment = () =>{
        increaseAge(age + 1)
    }

    const employment = () => {
        setIsEmployed("Yes")
    }

    return(
        <div>
            <p>Name: {name}</p>
            <button onClick={updateName}>Set Name</button>
            
            <p>Age: {age}</p>
            <button onClick={increment}>Increment Age</button>

            <p>Is Employed: {isEmployed}</p>
            <button onClick={employment}>Is Employed</button>
        </div>
    );
}
export default MyComponent 