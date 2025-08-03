import { useNavigate } from 'react-router-dom';
import '../styles/App.css';

const BookingConfirmation = () => {
  const navigate = useNavigate();

  return (
    <div className="confirmation-page">
      <div className="confirmation-card">
        <h2>Appointment Booked Successfully!</h2>
        <p>You will receive a confirmation email with the details of your appointment.</p>
        <button onClick={() => navigate('/')} className="home-btn">
          Return to Home
        </button>
      </div>
    </div>
  );
};

export default BookingConfirmation;