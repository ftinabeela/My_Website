import React, {useState} from "react"


function ToDoList(){

    const [tasks, setTasks] = useState([]) //just put empty array initially
    const [newTask, setNewTask] = useState("") //to add new task in array

    //for text box when we want to type something
    function handleInputChange(event){
        setNewTask(event.target.value)
    }

    function addTask(){
        //wrap everything in if statement, so that xdela dia add empty list
        //use trim() method to remove any white space
        if(newTask.trim() !== ""){ //xnak bgi ada empty list
            setTasks(t => [...t, newTask ]) //nk insert dlm array
            setNewTask("")
        }
        
    }

    function deleteTask(index){
        const updatedTasks = tasks.filter((_, i) => i !== index)
        setTasks(updatedTasks)
       // setTasks(tasks.filter((_, i) => i !== index)) //short way
    }

    function moveTaskUp(index){
      //check if element is already at the top

      if (index > 0) { // 0 represents top
        const updatedTasks = [...tasks]; //create new array of updated tasks

        //use array destructuring to swap 2 elements within an array
        [updatedTasks[index], updatedTasks[index - 1]] = 
        [updatedTasks[index - 1], updatedTasks[index]];
        setTasks(updatedTasks);
      }
    }

    function moveTaskDown(index){
      // if element already at the bottom, we dont want it to move
      if (index < tasks.length - 1) {
        
        const updatedTasks = [...tasks]; //create new array of updated tasks

        //use array destructuring to swap 2 elements within an array
        [updatedTasks[index], updatedTasks[index + 1]] = 
        [updatedTasks[index + 1], updatedTasks[index]];
        setTasks(updatedTasks);
      }
    }

    return (
        <div className="body">
      <div className="to-do-list">
        <h1>To-Do-List</h1>
        <div>
          <input
            type="text"
            placeholder="Enter a task..."
            value={newTask}
            onChange={handleInputChange}
          />
          <button className="add-button" onClick={addTask}>
            Add
          </button>
        </div>

        <ol>
          {tasks.map(
            (
              task,
              index //after arrow function tu, what we like to do w each task
            ) => (
              <li key={index}>
                {/* text for each list item element */}
                <span className="text" >{task}</span>{" "}
                <button
                  className="delete-button"
                  onClick={() => deleteTask(index)}
                >
                  Delete
                </button>
                <button
                  className="move-button"
                  onClick={() => moveTaskUp(index)}
                >
                  ☝🏻
                </button>
                <button
                  className="move-button"
                  onClick={() => moveTaskDown(index)}
                >
                  👇🏻
                </button>
              </li>
            )
          )}
        </ol>
      </div>
      </div>
    );
}
export default ToDoList