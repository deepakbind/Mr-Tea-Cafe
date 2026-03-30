// import { Link } from "react-router-dom";
// import SectionTitle from "../components/SectionTitle";
// import TeaCard from "../components/TeaCard";
// import ReviewCard from "../components/ReviewCard";
// import { popularTeas, specialTeas, reviews } from "../data/data";
// import "./Home.css";
// import burgerImg from "../assets/burger1.png";

// function Home() {
//   return (
//     <>
//       {/* <section className="hero">
//         <div className="container hero-content">
//           <div className="hero-text">
//             <span className="badge">Welcome to Mr. Tea Cafe</span>
//             <h1>Where Every Cup Brings Comfort, Flavor, and Warmth</h1>
//             <p>
//               Discover handcrafted teas, delicious snacks, and a cozy cafe atmosphere
//               designed for relaxing moments and meaningful conversations.
//             </p>
//             <div className="hero-buttons">
//               <Link to="/menu" className="btn btn-primary">
//                 Explore Menu
//               </Link>
//               <Link to="/contact" className="btn btn-secondary">
//                 Visit Us
//               </Link>
//               </div>
//           </div>
//           <div className="hero-image">
//             <img
//               src="https://i.pinimg.com/736x/48/6a/c0/486ac0c895e28a637a23187742a69e20.jpg"
//               alt="Tea cup"
//             />
//           </div>
//         </div>
//       </section> */}

//       <section className="hero-dark">
//         <div className="container hero-dark-content">
//           {/* LEFT TEXT */}
//           <div className="hero-left">
//             <h4>Be the quickest in your food delivery.</h4>
//             <p>
//               Join us to serve your favorite cafe delicious food and drinks with
//               quick and free delivery.
//             </p>

//             <div className="hero-buttons">
//               <Link to="/menu" className="btn btn-primary">
//                 Order Now
//               </Link>
//               <Link to="/contact" className="btn btn-outline">
//                 How to Order
//               </Link>
//             </div>
//           </div>

//           {/* RIGHT IMAGE */}
//           <div className="hero-right">
//             <img src={burgerImg} alt="Food" />
//           </div>
//         </div>

//         {/* FEATURES */}
//         <div className="hero-features container">
//           <div className="feature">⚡ Fastest Delivery</div>
//           <div className="feature">🍔 Best Quality Food</div>
//           <div className="feature">😊 Enjoy Your Meal</div>
//         </div>
//       </section>

//       <section className="section">
//         <div className="container">
//           <SectionTitle
//             title="Popular Tea"
//             subtitle="Our customer favorites made fresh with premium ingredients."
//           />
//           <div className="grid grid-3">
//             {popularTeas.map((item) => (
//               <TeaCard key={item.id} item={item} />
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="section section-light">
//         <div className="container">
//           <SectionTitle
//             title="Special Tea"
//             subtitle="Unique tea blends created for a memorable taste experience."
//           />
//           <div className="grid grid-3">
//             {specialTeas.map((item) => (
//               <TeaCard key={item.id} item={item} />
//             ))}
//           </div>
//         </div>
//       </section>
//       <section className="section">
//         <div className="container">
//           <SectionTitle
//             title="Customer Reviews"
//             subtitle="What our tea lovers say about their experience at Mr. Tea Cafe."
//           />
//           <div className="grid grid-3">
//             {reviews.map((review) => (
//               <ReviewCard key={review.id} review={review} />
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// export default Home;

import { Link, useNavigate } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import ReviewCard from "../components/ReviewCard";
import { reviews } from "../data/data";
import "./Home.css";
import burgerImg from "../assets/burger1.png";

import {
  FaLeaf,
  FaTruck,
  FaRupeeSign,
  FaHandsWash,
} from "react-icons/fa";

function Home() {
  const navigate = useNavigate();

  // ✅ MAIN FIX FUNCTION
  const goToMenuSection = (id) => {
    navigate("/menu");

    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const yOffset = -90;
        const y =
          el.getBoundingClientRect().top + window.pageYOffset + yOffset;

        window.scrollTo({
          top: y,
          behavior: "smooth",
        });
      }
    }, 300);
  };

  return (
    <>
      {/* HERO */}
      <section className="hero-dark">
        <div className="container hero-dark-content">
          <div className="hero-left">
            <h4>Be the quickest in your food delivery.</h4>
            <p>
              Join us to serve your favorite cafe delicious food and drinks.
            </p>

            <div className="hero-buttons">
              <Link to="/menu" className="btn btn-primary">
                Order Now
              </Link>
              <Link to="/contact" className="btn btn-outline">
                How to Order
              </Link>
            </div>
          </div>

          <div className="hero-right">
            <img src={burgerImg} alt="Food" />
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section section-light">
        <div className="container">
          <SectionTitle title="Why Choose Us" subtitle="Our strengths" />

          <div className="menu-tabs">
            <div className="menu-tab">
              <FaLeaf />
              <p>Fresh Ingredients</p>
            </div>

            <div className="menu-tab">
              <FaTruck />
              <p>Fast Delivery</p>
            </div>

            <div className="menu-tab">
              <FaRupeeSign />
              <p>Affordable Price</p>
            </div>

            <div className="menu-tab">
              <FaHandsWash />
              <p>Hygienic Preparation</p>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ MENU TABS (FIXED) */}
      <section className="section">
        <div className="container">
          <SectionTitle
            title="Our Tea Menu"
            subtitle="Browse by category"
          />

          <div className="menu-tabs">

            <div className="menu-tab" onClick={() => goToMenuSection("menu-card")}>
              📋 <p>Menu</p>
            </div>

            <div className="menu-tab" onClick={() => goToMenuSection("milk-tea")}>
              🥛 <p>Milk Tea</p>
            </div>

            <div className="menu-tab" onClick={() => goToMenuSection("green-tea")}>
              🍃 <p>Green Tea</p>
            </div>

            <div className="menu-tab" onClick={() => goToMenuSection("special-tea")}>
              ⭐ <p>Special Tea</p>
            </div>

            <div className="menu-tab" onClick={() => goToMenuSection("snacks")}>
              🍔 <p>Snacks</p>
            </div>

          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section">
        <div className="container">
          <SectionTitle
            title="Customer Reviews"
            subtitle="What our tea lovers say"
          />

          <div className="grid grid-3">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;