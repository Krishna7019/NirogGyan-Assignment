import '../styles/App.css';

const LoadingSpinner = () => {
  return (
    <div className="loading-spinner">
      <div className="spinner"></div>
      <p>Loading doctors...</p>
    </div>
  );
};

export default LoadingSpinner;