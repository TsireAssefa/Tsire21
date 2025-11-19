import React, { useState } from "react";
import "./Todo.css";
export default function MyTodo() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
const [searchTerm,setSearchTerm]=useState("");
  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos([
        ...todos,
        { id: todos.length + 1, title: inputValue, completed: false },
      ]);
      setInputValue("");
    }
  };
 const filteredTodos = todos.filter((t) =>  
t.title.toLowerCase().includes(searchTerm.toLowerCase()));  
  const delateTodo=(id)=>{
    setTodos((prev)=>prev.filter((todo)=>todo.id !==id));
  }
    console.log(searchTerm);
  console.log(delateTodo);
  return (
    <>
    <div className="flex justify-center ">

      <div className="bg-pink-300 border">
        <h1 className="text-red-800 text-center">Todo List</h1>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        className="border"/>
        <button onClick={addTodo} >Add Todo</button>
        <ul>
          {filteredTodos.map((todo) => (
            <div className="flex gap-6 justify-center"> 
            <li key={todo.id}>{todo.title}</li>
            <button onClick={()=>delateTodo(todo.id)}>X</button>
            </div>
          ))}
        </ul>
        <input type="text" 
        placeholder="serch for to-do"
        value={searchTerm}
        onChange={(e)=>setSearchTerm(e.target.value)}
       className="border" />
        
      </div>
    </div>
    </>
  );
}