import React, { useState } from "react";
import "./App.css";

function App() {
  const [searchText, setSearchText] = useState("");
  const [meals, setMeals] = useState([]);
  const [selectedMeal, setSelectedMeal] = useState(null);

  const searchMeals = async () => {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchText}`
    );
                  
    const data = await response.json();

    if (data.meals) {
      setMeals(data.meals);
    } else {
      setMeals([]);
    }
  };

  // Random price generator
  const getPrice = () => {
    return Math.floor(Math.random() * 400) + 100;
  };

  return (
    <div className="container">

  {/* Navbar */}
  <nav className="navbar">
    <div className="logo">🍔 MealDB</div>

    <ul className="nav-links">
      <li>Home</li>
      <li>Recipes</li>
      <li>Popular</li>
      <li>Contact</li>
    </ul>
  </nav>

  <h1>🍔 Meal DB App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search meal..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <button onClick={searchMeals}>Search</button>
      </div>

      {/* Meal Cards */}
      <div className="meal-container">
        {meals.map((meal) => (
          <div
            className="meal-card"
            key={meal.idMeal}
            onClick={() => setSelectedMeal(meal)}
          >
            <img src={meal.strMealThumb} alt={meal.strMeal} />

            <h2>{meal.strMeal}</h2>

            <p>{meal.strCategory}</p>

            <h3>₹ {getPrice()}</h3>
          </div>
        ))}
      </div>

      {/* Recipe Details */}
      {selectedMeal && (
        <div className="recipe-popup">
          <div className="recipe-content">
            <button
              className="close-btn"
              onClick={() => setSelectedMeal(null)}
            >
              X
            </button>

            <img
              src={selectedMeal.strMealThumb}
              alt={selectedMeal.strMeal}
            />

            <h2>{selectedMeal.strMeal}</h2>

            <h3>Category: {selectedMeal.strCategory}</h3>

            <h3>Area: {selectedMeal.strArea}</h3>

            <h3>Instructions</h3>

            <p>{selectedMeal.strInstructions}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;