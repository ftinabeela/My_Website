import React, { useState } from "react";

function MyComponent3() {
    //in {} is object
  const [car, setCar] = useState({
    year: 2025,
    make: "Ford",
    model: "Mustang",
  });

  //handling changes using event
  function handleYearChange(event){
    // use spread operater which is ...car to take all 3 property.
    // if just put {year: 2026}, it will only show year. make and model are not shown
    //...car is == {year:2025}, {make: "Ford"}, {model:"Mustang"}, {year:2026}
    //if ada 2 property yg sama, dia akn amik yg latest
    //setCar({...car, year: 2026}) //=>can only change to 2026
    //setCar({ ...car, year: event.target.value }); //can change any year
    setCar(c => ({ ...c, year: event.target.value }));//use arrow function (updater function) and letak () before {} sbb {} means multi-line //allow safe update
  }

  function handleMakeChange(event){
    setCar(c => ({...c, make: event.target.value}))
  }

  function handleModelChange(event){
    setCar(c => ({...c, model: event.target.value}))
  }

  return (
    <div>
      <p>
        Your favourite car is: {car.year} {car.make} {car.model}
      </p>

      {/* create 3 input elements */}
      <input type="number" value={car.year} onChange={handleYearChange}/><br />
      <input type="text" value={car.make} onChange={handleMakeChange}/><br />
      <input type="text" value={car.model} onChange={handleModelChange}/><br />
    </div>
  );
}
export default MyComponent3;
