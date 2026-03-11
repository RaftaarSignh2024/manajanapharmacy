import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ContactPage from './pages/ContactPage';
import AdmissionEnquiryPage from './pages/AdmissionEnquiryPage';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admission-enquiry" element={<AdmissionEnquiryPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
