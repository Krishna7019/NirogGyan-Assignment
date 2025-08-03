import { createContext, useState, useContext } from 'react';
import { DoctorContext } from './DoctorContext';

export const AppointmentContext = createContext();

export const AppointmentProvider = ({ children }) => {
  const { doctors, setDoctors } = useContext(DoctorContext);
  const [appointments, setAppointments] = useState([]);

  const bookAppointment = (appointment) => {
    // Update doctor's appointments
    setDoctors(prevDoctors => 
      prevDoctors.map(doctor => 
        doctor.id === appointment.doctorId
          ? { ...doctor, appointments: [...doctor.appointments, appointment] }
          : doctor
      )
    );
    
    // Add to global appointments
    setAppointments(prev => [...prev, appointment]);
  };

  return (
    <AppointmentContext.Provider value={{ appointments, bookAppointment }}>
      {children}
    </AppointmentContext.Provider>
  );
};