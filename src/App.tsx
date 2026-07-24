import { Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import BookLessonPage from "./BookLessonPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/book-a-lesson" element={<BookLessonPage />} />
    </Routes>
  );
}

export default App;