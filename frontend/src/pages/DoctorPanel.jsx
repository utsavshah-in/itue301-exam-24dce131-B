import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function DoctorPanel() {
  const { role } = useAuth();

  if (role !== 'doctor') {
    return <Navigate to="/my-appointments" replace />;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2>Doctor Panel</h2>
        <p className="page-subtitle">Manage consultation progress and patient visit flow.</p>
      </div>
      <div className="card">
        <p style={{ margin: 0 }}>
          Placeholder for patient visit status updates (booked → checked-in →
          in-consultation → completed).
        </p>
      </div>
    </div>
  );
}
