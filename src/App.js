import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SectionObjective from './components/SectionObjective';
import SidebarCard from './components/SidebarCard';
import Features from './components/Features';
import TechStack from './components/TechStack';
import Screenshots from './components/Screenshots';
import Footer from './components/Footer';
import DocumentationPage from './pages/DocumentationPage';
import './App.css';

function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-8">
        <Hero />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SectionObjective />
          <SidebarCard />
          <Features />
          <TechStack />
        </div>

        <Screenshots />
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/documentacao" element={<DocumentationPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
