import React from "react";
import "./App.css";
import FoodItems from "./components/FoodItems";
import ErrorMessage from "./components/Errormsg";

function App() {

  // let foodItems = ["Dal", "Green Begetables", "Roti", "Salad", "Milk"];

  return (
    <>
      <h1>This is Fragment, Map Method.</h1>
      <ul className="list-group">
        <li className="list-group-item">An item</li>
        <li className="list-group-item">An 2 item</li>
        <li className="list-group-item">An 3 item</li>
        <li className="list-group-item">An 4 item</li>
        <li className="list-group-item">An five item</li>
      </ul>

      <h1>Healthy Foods List</h1>
      <ErrorMessage></ErrorMessage>
      <FoodItems></FoodItems>
    </>
  );
}

export default App;
