import { differenceInCalendarDays } from "date-fns";
import Grid, { Col } from "../../UI/Grid";
// import { useNavigate } from "react-router-dom";
import useCstmNavigate from "../../hooks/useCstmNavigate";
import Modal from "../../UI/Modal";
import CheckoutModal from "../bookings/GuestInfoCard";

export default function TodayEntry({ eachEntry }) {
  const navigate = useCstmNavigate();
  return (
    <Grid className="flex items-center justify-between gap-1.5">
      <Col
        desktop={3}
        className={`rounded-full px-1 py-1.5 text-center text-sm font-bold uppercase ${
          eachEntry.status === "checked in"
            ? "bg-sky-200 text-sky-800"
            : "bg-green-200 text-green-800"
        }`}
      >
        {eachEntry.status === "checked in" ? "Departing" : "Arriving"}
      </Col>
      <Col className="flex items-center gap-1.5" desktop={4}>
        <img
          src={`https://flagsapi.com/${eachEntry.userId.countryCode}/flat/24.png`}
        />
        <p className="text-sm text-slate-800">{eachEntry.userId.userName}</p>
      </Col>
      <Col desktop={2} className="text-sm text-slate-800">
        {differenceInCalendarDays(eachEntry.endDate, eachEntry.startDate)}{" "}
        nights
      </Col>
      <Col desktop={3}>
        {eachEntry.status === "checked in" ? (
          <Modal>
            <Modal.Button>
              <button className="w-full cursor-pointer rounded-md bg-indigo-700 px-2.5 py-1 text-sm font-medium text-white uppercase enabled:hover:bg-indigo-800">
                check out
              </button>
            </Modal.Button>
            <Modal.Window>
              <CheckoutModal bookingId={eachEntry._id} />
            </Modal.Window>
          </Modal>
        ) : (
          <button
            className="w-full cursor-pointer rounded-md bg-indigo-700 px-2.5 py-1 text-sm font-medium text-white uppercase enabled:hover:bg-indigo-800"
            onClick={() => {
              if (eachEntry.status === "unconfirmed") {
                navigate(`/checkin/${eachEntry._id}`);
              }
            }}
          >
            check in
          </button>
        )}
      </Col>
    </Grid>
  );
}
