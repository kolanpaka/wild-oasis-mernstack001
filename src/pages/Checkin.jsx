import { useParams } from "react-router-dom";
import BookingDetailsCard from "../features/bookings/BookingDetailsCard";
import Button from "../UI/Button";
import { useMutation, useQuery } from "@tanstack/react-query";
import Spinner from "../UI/Spinner";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import apiRequest from "../utils/apiRequest";
import useCstmNavigate from "../hooks/useCstmNavigate";
import { useForm } from "react-hook-form";

export default function Checkin() {
  const navigate = useCstmNavigate();
  const queryClient = useQueryClient();
  const { register, handleSubmit } = useForm();
  const { bookingId } = useParams();

  const { data: state, isPending: bookingPending } = useQuery({
    queryKey: ["booking", bookingId],
    queryFn: async function () {
      const { booking } = await apiRequest(`bookings/${bookingId}`);
      return booking;
    },
  });

  const mutateBreakFast = useMutation({
    mutationFn: async function mutateBooking(data) {
      await toast.promise(
        apiRequest(`bookings/add-breakfast/${bookingId}`, {
          method: "POST",
          body: data,
        }),
        {
          loading: `Please wait, updating breakfast preferences for ${state.userId.userName}...`,
          success: `${state.userId.userName}, breakfast has been ${data.breakFast ? "added to" : "removed from"} your booking! 😊`,
          error: (error) => error.message,
        },
        {
          loading: {
            duration: 1500,
          },
          success: {
            duration: 2000,
          },
        },
      );
      queryClient.invalidateQueries({
        queryKey: ["booking", bookingId],
      });
    },
  });

  const mutation = useMutation({
    mutationFn: async function mutateBooking(bookingData) {
      await toast.promise(
        apiRequest(`bookings/check-in/${bookingId}`, {
          method: "POST",
          body: bookingData,
        }),
        {
          loading: "Checking in the guest…",
          success: "Guest has been successfully checked in.",
          error: (error) => error.message,
        },
        {
          loading: {
            duration: 1500,
          },
          success: {
            duration: 2000,
          },
        },
      );
      queryClient.invalidateQueries({ queryKey: ["booking", bookingId] });
      queryClient.invalidateQueries({
        queryKey: ["bookings"],
      });
    },
    onSuccess: function () {
      navigate(`/bookings/${bookingId}`);
    },
  });

  if (bookingPending) {
    return <Spinner />;
  }

  const { userId: guest, ...booking } = state;
  const disabledState = mutateBreakFast.isPending || mutation.isPending;

  return (
    <div className="pb-8">
      <div className="space-y-4">
        <BookingDetailsCard state={state} />

        <form
          onSubmit={handleSubmit(({ confirmation }) => {
            mutation.mutate({
              confirmation,
            });
          })}
        >
          <div className="flex items-center gap-2 space-y-3 rounded-md bg-white p-7 shadow">
            <input
              type="checkbox"
              id="breakFastPrice"
              disabled={disabledState}
              checked={booking.breakFast}
              className="m-0 h-[24px] w-[24px]"
              {...register("breakFast", {
                onChange: (e) => {
                  mutateBreakFast.mutate({
                    breakFast: e.target?.checked,
                  });
                },
              })}
            />
            <label htmlFor="breakFastPrice" className="text-lg">
              Want to add breakfast{" "}
              {booking.breakFast ? `for $${booking.extraSales}.00` : "😋"}
            </label>
          </div>
          <div className="flex items-center gap-2 space-y-3 rounded-md bg-white p-7 shadow">
            <input
              type="checkbox"
              className="m-0 h-[24px] w-[24px]"
              disabled={disabledState}
              id="confirmBox"
              {...register("confirmation")}
            />
            <label htmlFor="confirmBox" className="text-lg">
              I confirm that {guest.userName} has paid the total amount of $
              {booking.breakFast
                ? `${booking.totalSales}  ($${booking.sales}.00 + $${booking.extraSales}.00)`
                : booking.totalSales}
            </label>
          </div>

          <div className="mt-7 ml-auto flex justify-end gap-2">
            <Button
              className="bg-indigo-700 font-medium text-white hover:bg-indigo-800"
              disabled={disabledState}
            >
              Check in booking
            </Button>
            <Button
              className="border-2 border-slate-100 bg-white font-medium text-slate-700 hover:bg-slate-50"
              disabled={disabledState}
              onClick={(e) => {
                e.preventDefault(); // stops form submit
                e.stopPropagation(); // stops bubbling
                navigate(-1);
              }}
            >
              Back
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
