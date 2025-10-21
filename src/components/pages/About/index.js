import { Link } from "react-router-dom";
import "./index.css";
import restaurantFoodImage from "../Home/assets/restaurant-food.jpg";
import chefsMarioAndAdrianAImage from "../Home/assets/chefs-mario-and-adrian_a.jpg";
import Testimonials from "../Home/Testimonials";

const About = () => {
  return (
    <>
      <section className="about-hero">
        <div className="container grid">
          <div className="about-hero-information">
            <h1>Little Lemon</h1>
            <h2>Chicago</h2>
            <p>
              We are a family owned Mediterranean restaurant, located in the
              heart of Chicago. Our passion is delivering authentic
              Mediterranean cuisine made with love and tradition.
            </p>
            <Link className="button-primary" to="/bookings">
              Reserve a table
            </Link>
          </div>
          <img
            className="about-hero-image"
            src={restaurantFoodImage}
            alt="Restaurant interior"
          />
        </div>
      </section>

      <section className="container about-content">
        <div className="grid">
          <div className="about-description">
            <h2>Our Story</h2>
            <p>
              Founded by two passionate chefs, Mario and Adrian, Little Lemon
              brings the authentic flavors of the Mediterranean to Chicago. What
              started as a small family restaurant has grown into a beloved
              culinary destination, known for our commitment to traditional
              recipes and warm hospitality.
            </p>
            <p>
              Every dish we serve carries the heritage of Mediterranean cooking,
              prepared with locally sourced ingredients and our signature touch.
              From our famous Greek salad to our house-made desserts, each item
              on our menu tells a story of tradition and innovation.
            </p>
          </div>
          <img
            className="about-image"
            src={chefsMarioAndAdrianAImage}
            alt="Chefs Mario and Adrian"
          />
        </div>
      </section>

      <Testimonials />
    </>
  );
};

export default About;
