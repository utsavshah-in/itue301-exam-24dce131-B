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
    <div className="card appt-card">
      <div>
        <div className="appt-card-header">
          <span className="appt-no">
            #{appointmentNo}
            {visitType === 'video' && <span className="video-tag">VIDEO</span>}
          </span>
          <span className="pill" style={{ backgroundColor: badgeColor }}>
            {status}
          </span>
        </div>

        <div className="appt-meta">
          <div className="appt-meta-item">
            <strong>Doctor</strong>
            {doctorName}
          </div>
          <div className="appt-meta-item">
            <strong>Date & Time</strong>
            {formatDateDDMMYYYY(date)} · {timeSlot}
          </div>
          <div className="appt-meta-item">
            <strong>Visit Type</strong>
            {visitType}
          </div>
          <div className="appt-meta-item">
            <strong>Fee</strong>
            ₹{fee}
          </div>
        </div>
      </div>

      {status === 'booked' && (
        <button
          type="button"
          className="btn btn-danger"
          style={{ marginTop: '14px', alignSelf: 'flex-start' }}
          onClick={() => onCancel(appointmentNo)}
        >
          Cancel
        </button>
      )}
    </div>
  );
}
