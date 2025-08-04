

import React, {useState, useEffect} from "react"

function UseEffect(){
  const [count, setCount] = useState(0);
  const [color, setColor] = useState("green");
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  //use useEffect
  //function or arrow function of what you want to call when array[] changes
  //kalau [] is empty, it will only run one time

  //if `Count: ${count} ${color}` put [count, color, ]
  useEffect(() => {
    document.title = `Size: ${width} x ${height} `; //everytime this component renders, what would we like to do?

    //have an option of the code before the next render or when unmount the component
    return () => {
      //SOME CLEANUP CODE
    };
  }, [width, height]); // Runs only when `count` and `color` changes  //do this code only when the value updates

  useEffect(() => {
    window.addEventListener("resize", handleResize); // when window is change, handle this code
    console.log("EVENT LISTENER ADDED");

    return () => {
      window.removeEventListener("resize", handleResize);
      console.log("EVENT LISTENER REMOVED");
    };
  }, []); //only run when the component mounts

  function addButton() {
    setCount((c) => c + 1);
  }

  function subtract() {
    setCount((c) => c - 1);
  }

  function changeColor() {
    setColor((c) => (c === "green" ? "red" : "green"));
  }

  function handleResize() {
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
  }

  return (
    <>
      <p style={{ color: color }}>Count: {count}</p>
      <button onClick={addButton}>Add</button>
      <button onClick={subtract}>Subtract</button>
      <button onClick={changeColor}>Change color</button>
      <p>Window Width: {width}px</p>
      <p>Window Height: {height}px</p>
    </>
  );
}

export default UseEffect