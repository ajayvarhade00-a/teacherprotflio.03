import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import EducationPage from './pages/EducationPage';
import TeachingPage from './pages/TeachingPage';
import ResearchPage from './pages/ResearchPage';
import AchievementsPage from './pages/AchievementsPage';
import StudentsPage from './pages/StudentsPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="education" element={<EducationPage />} />
          <Route path="teaching" element={<TeachingPage />} />
          <Route path="research" element={<ResearchPage />} />
          <Route path="achievements" element={<AchievementsPage />} />
          <Route path="students" element={<StudentsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
