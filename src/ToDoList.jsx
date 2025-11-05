import React,{ useReducer , useState} from "react";

    const reducer = (state,action) => {
        switch (action.type) {
            case "ADD_TODO":
                return [
                    ...state,{ id : Date.now() , text : action.payload}
                ]
            case "DELETE_TODO" :
                return state.filter((todo) => todo.id !== action.payload)
            default: 
            
            return state;
        }
    }


const ToDoList = () => {

    const [todo ,dispatch ] = useReducer(reducer ,[]);
    const [task ,setTask ] = useState("");

    const handleAddTodo = () => {
        if (task.trim() === "") return;
        dispatch({ type : "ADD_TODO" ,payload : task });
        setTask("");
    }

    const handleDeleteTodo = (id) => {
        dispatch({ type : "DELETE_TODO" , payload :id})
    }

  return (
  <div>
    <h2>MY TODO APP</h2>
    <div>
        <input type="text" 
            value={task}
            placeholder="Enter a Task"
            onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleAddTodo}>Add Task</button>
    </div>
    <ul>
        {todo.map((todos) => 
            <li key={todos.id}>
                <span>{todos.text}</span>
                <button onClick={() => handleDeleteTodo(todos.id)}>Delete</button>
            </li>
        )}
    </ul>
  </div>
    );
};

export default ToDoList;
