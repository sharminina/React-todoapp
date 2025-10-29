import React,{ useState, useEffect }  from 'react';

function TaskManager() {
    const [todos, setTodos] = useState([]);
    const [task, setTask] = useState('');
  
    // Load TODOs from local storage on app startup
    useEffect(() => {
      const storedTodos = JSON.parse(localStorage.getItem('todos'));
      if (storedTodos) {
        setTodos(storedTodos);
      }
    }, []);
  
    // Update local storage whenever TODOs change
    useEffect(() => {
      localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);
  
    const handleAddTodo = () => {
      if (task.trim() !== '') {
        
        setTodos([...todos, task]);
        setTask('');
      }
      if (task.trim() === "") {
        alert("Please enter a task");
        return;
    }
    };
    const handleInputChange = (e) => {
        const inputValue = e.target.value;
        if (inputValue.length >= 50) {
            alert("Task length can't be more than 50 characters");
            
        }
        setTask(inputValue.slice(0, 50));
    };

  
    const handleRemoveTodo = (index) => {
      const newTodos = todos.filter((_, i) => i !== index);
      setTodos(newTodos);
    };
 
    return (
        <div className="App">
        <header className="App-header">
          <h1>Task Manager</h1>
          <div className="todo-input">
            <input
              type="text"
              placeholder="Add a new task"
              value={task}
              onChange={handleInputChange}
              maxLength="50"
            />
            <button onClick={handleAddTodo}>Add</button>
          </div>
          <h3 className='tasklist-header'>Tasks to-do</h3>
          {todos.length ===  0?
          <div className='notask'>No tasks added yet</div>:
          <ul className="todo-list">
            {todos.map((todo, index) => (

              <li key={index}>
               <p className='todo-show'> {todo} </p>
                <button onClick={() => handleRemoveTodo(index)}>Remove</button>
              </li>
            ))}
          </ul>
}
        </header>
      </div>
    )
}
export default TaskManager;
