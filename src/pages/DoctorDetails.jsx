import { useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DoctorContext } from '../context/DoctorContext';
import AppointmentForm from '../components/AppointmentForm';
import '../styles/DoctorProfile.css';

const DoctorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { doctors } = useContext(DoctorContext);
  const [showForm, setShowForm] = useState(false);
  
  const doctor = doctors.find(doc => doc.id === id);

  if (!doctor) {
    return (
      <div className="doctor-not-found">
        <h2>Doctor not found</h2>
        <button onClick={() => navigate('/')}>Back to Home</button>
      </div>
    );
  }

  return (
    <div className="doctor-details-container">
      <div className="doctor-header">
        <img src={doctor.image} alt={doctor.name} className="doctor-profile-image" />
        <div className="doctor-info">
          <h1>{doctor.name}</h1>
          <h3>{doctor.specialization}</h3>
          <div className="doctor-meta">
            <span>{doctor.yearsOfExperience} years experience</span>
            <span>{doctor.education}</span>
          </div>
          <p className="doctor-bio">{doctor.bio}</p>
        </div>
      </div>
      
      <div className="availability-section">
        <h2>Availability</h2>
        <div className="availability-slots">
          {doctor.availability.map((slot, index) => (
            <div key={index} className="slot">
              <h4>{slot.day}</h4>
              <p>{slot.time}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="action-buttons">
        <button 
          onClick={() => setShowForm(true)} 
          className="book-appointment-btn"
          disabled={doctor.appointments.length >= doctor.maxAppointments || doctor.onLeave}
        >
          {doctor.onLeave ? 'Currently On Leave' : 
           doctor.appointments.length >= doctor.maxAppointments ? 'Fully Booked' : 'Book Appointment'}
        </button>
        <button onClick={() => navigate('/')} className="back-btn">
          Back to Doctors
        </button>
      </div>
      
      {showForm && (
        <AppointmentForm 
          doctor={doctor} 
          onClose={() => setShowForm(false)} 
        />
      )}
    </div>
  );
};

export default DoctorDetails;