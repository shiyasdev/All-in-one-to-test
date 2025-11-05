import React, { useState } from "react";
import { useSelector , useDispatch } from "react-redux";
import { AddTodo , DeleteTodo } from "./Store";

function TodoApp() {

    const dispatch = useDispatch();
    const todo = useSelector((state) => state.todo);

    const [task ,setTask ] = useState("");

    const handleAddTodo = () => {
        if (task.trim() === "") return;
        dispatch(AddTodo(task));
        setTask("");
    }

  return (
    <div>
        <h2>sec TodoApp</h2>
        <div>
            <input type="text" 
              value={task}
              placeholder="Enter a Task"
              onChange={(e) => setTask(e.target.value)}
             />
             <button onClick={handleAddTodo}>Add Task</button>
        </div>
        <div>
            <ul>
                {todo.map((tasks) => 
                    <li key={tasks.id}>
                        <span>{tasks.text}</span>
                        <button onClick={() => dispatch(DeleteTodo(tasks.id))}>Dlelete</button>
                    </li>
                )}
            </ul>
        </div>
    </div>
  );
}

export default TodoApp;
