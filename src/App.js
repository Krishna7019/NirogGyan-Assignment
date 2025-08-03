import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DoctorProvider } from './context/DoctorContext';
import { AppointmentProvider } from './context/AppointmentContext';
import Home from './pages/Home';
import DoctorDetails from './pages/DoctorDetails';
import BookingConfirmation from './pages/BookingConfirmation';
import Navbar from './components/Navbar';
import './styles/App.css';

function App() {
  return (
    <DoctorProvider>
      <AppointmentProvider>
        <Router>
          <Navbar />
          <div className="app-container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/doctors/:id" element={<DoctorDetails />} />
              <Route path="/booking-confirmation" element={<BookingConfirmation />} />
            </Routes>
          </div>
        </Router>
      </AppointmentProvider>
    </DoctorProvider>
  );
}

export default App;