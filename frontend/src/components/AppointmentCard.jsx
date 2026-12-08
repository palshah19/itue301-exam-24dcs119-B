import "./AppointmentCard.css";

// Colour-map object: status -> CSS variable defined in index.css
const STATUS_COLORS = {
  booked: "var(--st-booked)",
  "checked-in": "var(--st-checked-in)",
  "in-consultation": "var(--st-in-consultation)",
  completed: "var(--st-completed)",
  cancelled: "var(--st-cancelled)",
};

// "2026-12-15T00:00:00.000Z" -> "15/12/2026" (UTC, matches how dates are stored)
function formatDate(value) {
  const d = new Date(value);
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getUTCFullYear()}`;
}

// Presentational only: receives data + onCancel, never calls the API.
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
  return (
    <article className={`ticket ${status === "cancelled" ? "ticket--void" : ""}`}>
      <div className="ticket__stub">
        <span className="ticket__time">{timeSlot}</span>
        <span className="ticket__date">{formatDate(date)}</span>
      </div>

      <div className="ticket__body">
        <div className="ticket__head">
          <h3 className="ticket__doctor">{doctorName}</h3>
          <span
            className="ticket__pill"
            style={{ backgroundColor: STATUS_COLORS[status] }}
          >
            {status}
          </span>
        </div>

        <p className="ticket__no">{appointmentNo}</p>

        <div className="ticket__meta">
          <span>₹{fee}</span>
          {visitType === "video" && <span className="ticket__video">VIDEO</span>}
          {visitType !== "video" && <span>In person</span>}
        </div>

        {status === "booked" && (
          <button
            className="btn btn--ghost ticket__cancel"
            onClick={() => onCancel(appointmentNo)}
          >
            Cancel
          </button>
        )}
      </div>
    </article>
  );
}
