import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { DoctorContext } from '../context/DoctorContext';
import DoctorList from '../components/DoctorList';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import '../styles/App.css';

const Home = () => {
  const { doctors, loading } = useContext(DoctorContext);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const filteredDoctors = doctors.filter(doctor => 
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <LoadingSpinner />;

  return (
    <div className="home-page">
      <h1 className="page-title">Find Your Doctor</h1>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      
      {filteredDoctors.length === 0 ? (
        <div className="no-results">
          <p>No doctors found matching your search.</p>
          <button onClick={() => setSearchTerm('')} className="clear-search-btn">
            Clear Search
          </button>
        </div>
      ) : (
        <DoctorList doctors={filteredDoctors} />
      )}
    </div>
  );
};

export default Home;