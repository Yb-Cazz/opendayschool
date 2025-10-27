import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './css/App.css';
import Header from "./Header";
import AboutPage from "./pages/AboutPage";
import Home from './pages/Home';
import Footer from './Footer';
import AdmissionPage from './pages/Admission';
import ContactPage from './pages/ContactPage';
import LeadersPage from './pages/Leaderspage';


function App() {
  return (
    <Router>
      <div className="App">
        <Header />

        <Routes>
          <Route exact path='/' element={<Home />}/>
          <Route path='/aboutpage' element={<AboutPage />} />
          <Route path='/admission' element={<AdmissionPage />} />
          <Route path='/contact' element={<ContactPage />} />
          <Route path='/leaderspage' element={<LeadersPage />} />
          <Route path='/aboutpage/leaderspage' element={<LeadersPage />} />

        </Routes>

        <Footer />
      </div>
    </Router>
    
  );
}

export default App;
