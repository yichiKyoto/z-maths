import NavBar from "./components/NavBar";
import LeadTutor from "./components/LeadTutor";
import Reviews from "./components/Reviews";
import AtarResults from "./components/AtarResults";
import ExamShowcase from "./components/ExamShowcase";
import WhyZMaths from "./components/WhyZMaths";
import Contact from "./components/Contact";
import FadeInSection from "./components/FadeInSection";
import "./landing-page.css";

export default function LandingPage() {
  return (
    <div className="page">
      <NavBar />

      <main>
        <div className="section-grid">
          <FadeInSection>
            <LeadTutor />
          </FadeInSection>

          {/* <FadeInSection>
            <AtarResults />
          </FadeInSection>

          <FadeInSection>
            <ExamShowcase />
          </FadeInSection> */}

          <FadeInSection>
            <WhyZMaths />
          </FadeInSection>
        </div>
        <FadeInSection>
            <Reviews />
          </FadeInSection>

        <FadeInSection>
          <Contact />
        </FadeInSection>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Z-Maths Tuition. All rights reserved.</p>
      </footer>
    </div>
  );
}
