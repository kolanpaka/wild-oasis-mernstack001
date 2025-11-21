import Button from "../../UI/Button";
import { useParams } from "react-router-dom";
import useCstmNavigate from "../../hooks/useCstmNavigate";
import BookingDetailsCard from "./BookingDetailsCard";
import Spinner from "../../UI/Spinner";
import Modal from "../../UI/Modal";
import DeleteBooking from "./DeleteBooking";
import CheckoutModal from "./GuestInfoCard";
import { useQuery } from "@tanstack/react-query";
import apiRequest from "../../utils/apiRequest";

export default function ViewDetails() {
  const navigate = useCstmNavigate();
  const { bookingId } = useParams();

  const { isPending, data } = useQuery({
    queryKey: ["booking", bookingId],
    queryFn: async function () {
      const { booking } = await apiRequest(`bookings/${bookingId}`);
      return booking;
    },
  });

  if (isPending) {
    return (
      <div className="flex-center h-full">
        <Spinner />
      </div>
    );
  }

  return (
    <BookingDetailsCard state={data}>
      <div className="mt-7 ml-auto flex justify-end gap-2">
        {data.status !== "checked out" && (
          <>
            {data.status === "unconfirmed" && (
              <Button
                className="bg-indigo-700 font-medium text-white hover:bg-indigo-800"
                onClick={() => navigate(`/checkin/${data._id}`)}
              >
                Check in
              </Button>
            )}
            {data.status === "checked in" && (
              <Modal>
                <Modal.Button>
                  <Button className="bg-indigo-700 font-medium text-white hover:bg-indigo-800">
                    Check Out
                  </Button>
                </Modal.Button>
                <Modal.Window>
                  <CheckoutModal />
                </Modal.Window>
              </Modal>
            )}
          </>
        )}

        <Modal>
          <Modal.Button>
            <div className="flex items-center gap-3">
              <Button className="bg-red-700 font-medium text-white hover:bg-red-800">
                Delete Booking
              </Button>
            </div>
          </Modal.Button>
          <Modal.Window>
            <DeleteBooking />
          </Modal.Window>
        </Modal>

        <Button
          className="border-2 border-slate-100 bg-white font-medium text-slate-700 hover:bg-slate-50"
          onClick={() => navigate(-1)}
        >
          Back
        </Button>
      </div>
    </BookingDetailsCard>
  );
}
