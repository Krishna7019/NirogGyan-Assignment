import { Link } from 'react-router-dom';
import '../styles/DoctorCard.css';

const DoctorCard = ({ doctor }) => {
  const getAvailabilityStatus = () => {
    if (doctor.onLeave) return 'On Leave';
    if (doctor.appointments.length >= doctor.maxAppointments) return 'Fully Booked';
    return 'Available Today';
  };

  const statusClass = getAvailabilityStatus().toLowerCase().replace(' ', '-');

  return (
    <div className={`doctor-card ${statusClass}`}>
      <img src={doctor.image} alt={doctor.name} className="doctor-image" />
      <div className="doctor-info">
        <h3>{doctor.name}</h3>
        <p className="specialization">{doctor.specialization}</p>
        <p className={`availability ${statusClass}`}>
          {getAvailabilityStatus()}
        </p>
        <Link to={`/doctors/${doctor.id}`} className="view-profile-btn">
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;