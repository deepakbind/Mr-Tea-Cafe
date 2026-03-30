// function Footer() {
//   return (
//     <footer className="footer">
//       <div className="container footer-content">
//         <div>
//           <h3>Mr. Tea Cafe</h3>
//           <p>Freshly brewed happiness in every cup.</p>
//         </div>
//         <div>
//           <p>Email: hello@mrteacafe.com</p>
//           <p>Phone: +91 98765 43210</p>
//         </div>
//       </div>
//       <p className="copyright">© 2026 Mr. Tea Cafe. All rights reserved.</p>
//     </footer>
//   )
// }

// export default Footer



import { Link } from "react-router-dom";
import "./footer.css";

function Footer() {

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="container footer-content">

        {/* Left */}
        <div className="footer-section">
          <h3>Mr. Tea Cafe ☕</h3>
          <p>Freshly brewed happiness in every cup.</p>
        </div>

        {/* Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/" onClick={handleScrollTop}>Home</Link></li>
            <li><Link to="/about" onClick={handleScrollTop}>About</Link></li>
            <li><Link to="/menu" onClick={handleScrollTop}>Menu</Link></li>
            <li><Link to="/gallery" onClick={handleScrollTop}>Gallery</Link></li>
            <li><Link to="/contact" onClick={handleScrollTop}>Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: hello@mrteacafe.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

      </div>

      <p className="copyright">
        © 2026 Mr. Tea Cafe. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;