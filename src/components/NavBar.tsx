import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <header className="navbar">
      <div className="navbar__row">
        <div className="navbar__brand">
          <img src={logo} alt="Z-Maths logo" className="navbar__logo" />
          <h3>Z-Maths - Motivational 1 on 1 Tuition</h3>
        </div>
        <nav className="navbar__links">
          <Link to="/">About</Link>
          <Link to="/book-a-lesson">Contact</Link>
          <a
            href="https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID"
            target="_blank"
            rel="noopener noreferrer">
              Write a Google Review
          </a>
        </nav>
      </div>
    </header>
  );
}
