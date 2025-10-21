import "./index.css";
import MealCard from "../Home/MealCard";
import greekSaladImage from "../Home/assets/greek-salad.jpg";
import bruschettaImage from "../Home/assets/bruschetta.jpg";
import lemonDessertImage from "../Home/assets/lemon-dessert.jpg";

const meals = [
  {
    name: "Greek Salad",
    price: "$12.99",
    image: greekSaladImage,
    description: "Crisp lettuce, peppers, olives, and feta cheese.",
  },
  {
    name: "Bruschetta",
    price: "$8.99",
    image: bruschettaImage,
    description: "Grilled bread garlic, tomatoes, olive oil.",
  },
  {
    name: "Lemon Dessert",
    price: "$6.50",
    image: lemonDessertImage,
    description: "Light and tangy lemon cake with powdered sugar.",
  },
];

const Menu = () => {
  return (
    <section className="menu container">
      <h2>Our menu</h2>
      <div className="menu-grid">
        {meals.map((meal, index) => (
          <MealCard key={index} meal={meal} />
        ))}
      </div>
    </section>
  );
};

export default Menu;
