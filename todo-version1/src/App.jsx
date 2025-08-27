import { useState } from "react";
import Appname from "./components/Appname";
import Addtodo from "./components/Addtodo";
import Todoitem from "./components/todoitem";
import Todoitems from "./components/todoitems";
import "./app.css";
function App() {
  
  const todoItems = [
    {
      name: "buy milk",
      date: "12 /12/2024",
    },
    {
      name: "Go to college",
      date:"13/2/2024",
    },
  ];
  return (
    <center className="todo-container">
      <Appname />
      <Addtodo />

      <Todoitems todoItems={todoItems}/>
    </center>
  );
}

export default App;
