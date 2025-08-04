//updater function = A function passed an argument to seState() ususally
//                  ex.: setYear(arrow function)
//                  Allow for safe updates based on the previous state
//                  Used with multiple state updates n asynchronous functions
//                  Good pratice to use updater function
import React, { useState } from "react"

function Counter(){
    const [count, setCount] = useState(0);

    const increment = () =>{
        //kalau gini, dia akn increase one by one sbb dia based on CURRENT state
        // setCount(count + 1);
        // setCount(count + 1);
        // setCount(count + 1);

        //tpi yang ni based on PREVIOUS state, not current state
        setCount((c) => c + 1); 
        setCount((c) => c + 1); 
        setCount((c) => c + 1); 
    }

     const decrement = () => {
       setCount((c) => c - 1);
       setCount((c) => c - 1);
       setCount((c) => c - 1);
     };

    const reset = () =>{
        setCount(c => c = 0);
    }

   

    return (
      <div className="counter-container">
        <p className="counter-display">{count}</p>
        <button className="counter-button" onClick={increment}>
          Increase
        </button>
        <button className="counter-button" onClick={decrement}>
          Decrease
        </button>
        <button className="counter-button"  onClick={reset}>
          Reset
        </button>
      </div>
    );
}
export default Counter