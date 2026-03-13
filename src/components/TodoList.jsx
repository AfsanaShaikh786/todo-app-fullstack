
import React, {useState} from "react";
import "./Styles.css";
function TodoList () {
    const [todos , setTodos] = useState ([]);
    const [inputValue , setInputValue] = useState('');

    const handleChange =(e) => {
        setInputValue(e.target.value)
    }
    function handleSubmit (e){
        e.preventDefault()
        if(inputValue.trim()){
            const newTodo = {
                id: Date.now(),
                text: inputValue
            };
            setTodos([...todos , newTodo])
            setInputValue('')
        }
        
    }
    const handleDelete = (id) =>{
    //    const newTodos = [...todos]; 
    //    newTodos.splice(index , 1);
       setTodos(todos.filter(todo=> todo.id !== id));
    }
    const handleEdit = (id) => {
    const newText = prompt('Edit todo:', todos.find(t => t.id === id).text);
    if (newText && newText.trim()) {
        setTodos(todos.map(todo => 
            todo.id === id ? {...todo, text: newText} : todo
        ));
    }
};


  return (
    <div className="todo-container">
      <form onSubmit={(e) => e.preventDefault()}>
        <h1>Todo List</h1>
        <input type="text" 
        value={inputValue} 
        onChange={handleChange}
        placeholder="Enter a new Todo..."
         />
        <button onClick={handleSubmit}>Add Todo</button>
      </form>
      {todos.length === 0 ? (
        <p className="empty-message">No todos yet added on above!</p>
      ) : (
      <ul>
        { todos.map ((todo ) =>(
          <li key={todo.id}>
            {todo.text}
          
         <button onClick={() => handleEdit(todo.id)}>Edit</button>
         <button onClick={() =>handleDelete(todo.id)}>Delete</button>
         </li>
        ))}
      </ul>
      )}
    </div>
  );
}

export default TodoList;