import "./index.css";
import { Link } from "react-router-dom";
import {
  faMotorcycle,
  faLocationDot,
  faClock,
  faPhoneVolume,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import MealCard from "../Home/MealCard";
import greekSaladImage from "../Home/assets/greek-salad.jpg";
import bruschettaImage from "../Home/assets/bruschetta.jpg";
import lemonDessertImage from "../Home/assets/lemon-dessert.jpg";

const popularItems = [
  {
    name: "Greek Salad",
    price: "$12.99",
    image: greekSaladImage,
    description: "Fresh Mediterranean salad with feta cheese and olives.",
  },
  {
    name: "Bruschetta",
    price: "$8.99",
    image: bruschettaImage,
    description: "Grilled bread with garlic, fresh tomatoes, and olive oil.",
  },
  {
    name: "Lemon Dessert",
    price: "$6.50",
    image: lemonDessertImage,
    description: "Light and tangy lemon cake with powdered sugar.",
  },
];

const deliveryInfo = [
  {
    icon: faClock,
    title: "Delivery Hours",
    info: "Mon-Sun: 11:30 AM - 9:00 PM",
  },
  {
    icon: faLocationDot,
    title: "Delivery Area",
    info: "Within 5 miles of Chicago downtown",
  },
  {
    icon: faPhoneVolume,
    title: "Phone Orders",
    info: "(312) 593-2744",
  },
];

const OrderOnline = () => {
  return (
    <div className="container order-online">
      <section className="order-header">
        <h2>Order Online</h2>
        <p className="order-description">
          Enjoy our delicious Mediterranean cuisine from the comfort of your
          home. Order online for pickup or delivery.
        </p>
      </section>

      <section className="delivery-info">
        {deliveryInfo.map((item, index) => (
          <div key={index} className="info-card">
            <FontAwesomeIcon icon={item.icon} size="2x" />
            <h3>{item.title}</h3>
            <p>{item.info}</p>
          </div>
        ))}
      </section>

      <section className="popular-items">
        <h3>Popular Items</h3>
        <div className="menu-grid">
          {popularItems.map((meal, index) => (
            <MealCard key={index} meal={meal} />
          ))}
        </div>
      </section>

      <section className="order-cta">
        <Link to="/menu" className="button-primary">
          View Full Menu <FontAwesomeIcon icon={faMotorcycle} />
        </Link>
      </section>
    </div>
  );
};

export default OrderOnline;
