import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import MyTodo from "./Components/Todo.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <MyTodo />
    </>
  );
}

export default App;