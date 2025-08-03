import { createContext, useState, useEffect } from 'react';

export const DoctorContext = createContext();

export const DoctorProvider = ({ children }) => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setDoctors([
        {
          id: '1',
          name: 'Dr. Sarah Johnson',
          specialization: 'Cardiologist',
          image: 'https://img.freepik.com/free-photo/beautiful-young-female-doctor-looking-camera-office_1301-7807.jpg',
          bio: 'Board certified cardiologist with 10 years of experience. Specializes in heart disease prevention and treatment.',
          yearsOfExperience: 10,
          education: 'MD, Harvard Medical School',
          availability: [
            { day: 'Monday', time: '9:00 AM - 5:00 PM' },
            { day: 'Wednesday', time: '9:00 AM - 5:00 PM' },
            { day: 'Friday', time: '10:00 AM - 3:00 PM' }
          ],
          maxAppointments: 15,
          appointments: [],
          onLeave: false
        },
        {
          id: '2',
          name: 'Dr. Michael Chen',
          specialization: 'Neurologist',
          image: 'https://img.freepik.com/free-photo/doctor-with-his-arms-crossed-white-background_1368-5790.jpg',
          bio: 'Neurology specialist with expertise in migraine treatment and neurological disorders.',
          yearsOfExperience: 8,
          education: 'MD, Johns Hopkins University',
          availability: [
            { day: 'Tuesday', time: '8:00 AM - 4:00 PM' },
            { day: 'Thursday', time: '8:00 AM - 4:00 PM' },
            { day: 'Saturday', time: '9:00 AM - 1:00 PM' }
          ],
          maxAppointments: 12,
          appointments: [],
          onLeave: false
        },
        {
          id: '3',
          name: 'Dr. Emily Wilson',
          specialization: 'Pediatrician',
          image: 'https://img.freepik.com/free-photo/pleased-young-female-doctor-standing-hospital-hallway-with-paper-folder_1098-18887.jpg',
          bio: 'Pediatric specialist focused on child wellness and development.',
          yearsOfExperience: 6,
          education: 'MD, Stanford University',
          availability: [
            { day: 'Monday', time: '10:00 AM - 6:00 PM' },
            { day: 'Wednesday', time: '10:00 AM - 6:00 PM' },
            { day: 'Friday', time: '9:00 AM - 2:00 PM' }
          ],
          maxAppointments: 18,
          appointments: [],
          onLeave: true
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <DoctorContext.Provider value={{ doctors, setDoctors, loading }}>
      {children}
    </DoctorContext.Provider>
  );
};