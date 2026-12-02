import { Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import HomePage from '@/pages/HomePage/HomePage';
import PracticePage from '@/pages/PracticePage/PracticePage';
import ListeningPage from '@/pages/ListeningPage/ListeningPage';
import GrammarPage from '@/pages/GrammarPage/GrammarPage';
import TextbookPage from '@/pages/TextbookPage/TextbookPage';
import CulturePage from '@/pages/CulturePage/CulturePage';
import ResourcesPage from '@/pages/ResourcesPage/ResourcesPage';
import NotFoundPage from '@/pages/NotFoundPage/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="practice" element={<PracticePage />} />
        <Route path="listening" element={<ListeningPage />} />
        <Route path="grammar" element={<GrammarPage />} />
        <Route path="textbook" element={<TextbookPage />} />
        <Route path="culture" element={<CulturePage />} />
        <Route path="resources" element={<ResourcesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}