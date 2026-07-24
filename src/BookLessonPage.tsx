import NavBar from "./components/NavBar";
import ContactForm from "./components/ContactForm";
import "./landing-page.css";

export default function BookLessonPage() {
  return (
    <div className="page">
      <NavBar />
      <main>
        <ContactForm />
      </main>
    </div>
  );
}