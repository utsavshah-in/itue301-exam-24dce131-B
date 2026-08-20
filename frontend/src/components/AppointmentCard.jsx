function AppointmentCard({
  patientName,
  doctorName,
  date,
  timeSlot,
  status,
}) {
  return (
    <div>
      <h3>Appointment</h3>

      <p>Patient: {patientName}</p>
      <p>Doctor: {doctorName}</p>
      <p>Date: {date}</p>
      <p>Time Slot: {timeSlot}</p>
      <p className={`status-${status}`}>
        Status: {status}
      </p>
    </div>
  );
}

export default AppointmentCard;