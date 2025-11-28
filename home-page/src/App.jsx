import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CoursePage from './pages/CoursePage';
import OverviewPage from './pages/OverviewPage';
import CurriculumPage from './pages/CurriculumPage';
import InstructorPage from './pages/InstructorPage';
import ReviewsPage from './pages/ReviewsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/course/:courseId" element={<CoursePage />} />
        <Route path="/course/:courseId/overview" element={<OverviewPage />} />
        <Route path="/course/:courseId/curriculum" element={<CurriculumPage />} />
        <Route path="/course/:courseId/instructor" element={<InstructorPage />} />
        <Route path="/course/:courseId/reviews" element={<ReviewsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;