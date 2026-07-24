import logo from "../assets/logo.png";

export default function NavBar() {
  return (
    <header className="navbar">
      <div className="navbar__row">
        <div className="navbar__brand">
          <img src={logo} alt="Z-Maths logo" className="navbar__logo" />
          <h3>Z-Maths - Motivational 1 on 1 Tuition</h3>
        </div>
        <nav className="navbar__links">
          <a href="#lead-tutor">About</a>
          <a href="#contact">Book a Lesson</a>
          <a href="#reviews">Write a Review</a>
        </nav>
      </div>
    </header>
  );
}
