import "./App.css";
import { useState } from "react";
import ButtonComponent from "./ButtonComponent";
import InputComponent from "./InputComponent";

function App() {
  const [toDos, setToDo] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const buttonOnClickHandler = () => {
    setToDo([...toDos, inputValue]);
    setInputValue("");
  };

  return (
    <div className="App">
      <h1>Welcome to To Do App!</h1>
      <div className="app_container">
        <div className="app_input">
          <InputComponent value={inputValue} onChange={setInputValue} />
        </div>
        <ButtonComponent onClick={buttonOnClickHandler} />
        <ul>
          {toDos.map((elemnt, index) => (
            <li key={index}>{elemnt}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
