import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home       from './pages/Home';
import About      from './pages/About';
import Academics  from './pages/Academics';
import Admissions from './pages/Admissions';
import News       from './pages/News';
import Contact    from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/about"      element={<About />} />
          <Route path="/academics"  element={<Academics />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/news"       element={<News />} />
          <Route path="/contact"    element={<Contact />} />
          <Route path="*"           element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
