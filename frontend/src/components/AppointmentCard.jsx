const STATUS_COLORS = {
  booked: '#2563eb',
  'checked-in': '#0d9488',
  'in-consultation': '#ea580c',
  completed: '#16a34a',
  cancelled: '#6b7280',
};

function formatDateDDMMYYYY(dateInput) {
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return '';
  const day = String(d.getUTCDate()).padStart(2, '0');
  const month = String(d.getUTCMonth() + 1).padStart(2, '0');
  const year = d.getUTCFullYear();
  return `${day}/${month}/${year}`;
}

export default function AppointmentCard({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel,
}) {
  const badgeColor = STATUS_COLORS[status] || '#6b7280';

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <strong>
          #{appointmentNo}
          {visitType === 'video' && <span className="video-tag">VIDEO</span>}
        </strong>
        <span className="pill" style={{ backgroundColor: badgeColor }}>
          {status}
        </span>
      </div>
      <p style={{ margin: '4px 0' }}>
        <strong>Doctor:</strong> {doctorName}
      </p>
      <p style={{ margin: '4px 0' }}>
        <strong>Date:</strong> {formatDateDDMMYYYY(date)} | <strong>Time:</strong> {timeSlot}
      </p>
      <p style={{ margin: '4px 0' }}>
        <strong>Visit Type:</strong> {visitType} | <strong>Fee:</strong> ₹{fee}
      </p>
      {status === 'booked' && (
        <button
          type="button"
          className="btn btn-danger"
          style={{ marginTop: '10px' }}
          onClick={() => onCancel(appointmentNo)}
        >
          Cancel
        </button>
      )}
    </div>
  );
}
