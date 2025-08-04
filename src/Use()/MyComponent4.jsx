import React, {useState} from "react"

function MyComponent4(){

    const [foods, setFoods] = useState(["Apple", "Orange", "Banana"])

    function handleAddFood(){
        const newFood = document.getElementById("foodInput").value
        document.getElementById("foodInput").value = "";

        setFoods(f => [...f, newFood])
    }

    function handleRemoveFood(index){
        //use filter method of array
        // i != index tht we receive
        // element parameter is give to us, but we're not using it. 
        // so, replace w _ to indicate that parameter being passed to the function is ignored 
        setFoods(foods.filter((_, i) => i !== index))
    }

    return (
      <div>
        <h2>List of Food</h2>
        <ul>
          {/* use map method */}
          {foods.map((food, index) => (
            <li key={index} onClick={() => handleRemoveFood(index)}>
                {food}
                </li>
          ))}
        </ul>
        <input type="text" name="" id="foodInput" placeholder="Enter food name" />
        <button onClick={handleAddFood}>Add Food</button>
      </div>
    );
}
export default MyComponent4