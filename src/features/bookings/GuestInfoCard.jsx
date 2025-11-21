import { HiXMark } from "react-icons/hi2";
import { format, differenceInCalendarDays } from "date-fns";
import { HiOutlineCurrencyDollar } from "react-icons/hi2";
import { HiOutlineUser } from "react-icons/hi2";
import { PiListHeartLight } from "react-icons/pi";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useState } from "react";
import apiRequest from "../../utils/apiRequest";
import { useParams } from "react-router-dom";
import Spinner from "../../UI/Spinner";

export default function CheckoutModal({
  closeModal,
  bookingId: booking_id,
  closeMenu,
}) {
  const para = useParams();
  const bookingId = booking_id || para.bookingId;
  console.log(bookingId);
  const { isPending, data } = useQuery({
    queryKey: ["booking", bookingId],
    queryFn: async function () {
      const { booking } = await apiRequest(`bookings/${bookingId}`);
      return booking;
    },
  });

  const { userId: guest = {}, cabinId: cabins = {}, ...booking } = data || {};
  const queryClient = useQueryClient();
  const [confirmCheckout, setConfirmCheckout] = useState(false);

  console.log(confirmCheckout);

  const mutation = useMutation({
    mutationFn: async function (mutateObj) {
      await toast.promise(
        apiRequest(`bookings/check-out/${booking._id}`, {
          method: "POST",
          body: mutateObj,
        }),
        {
          success: `Checked out booking ${booking._id} for ${guest.userName} successfully.`,
          loading: `Checkout in progress for booking ${booking._id} of ${guest.userName}…`,
          error: (error) => error.message,
        },
      );
      queryClient.invalidateQueries({
        queryKey: ["bookings"],
      });
      queryClient.invalidateQueries({
        queryKey: ["booking", booking._id],
      });
    },
    onSettled: () => {
      closeModal?.();
      closeMenu?.();
      // navigate(`/bookings?page=${page}`);
    },
  });

  return (
    <>
      {isPending ? (
        <div className="flex-center h-full">
          <Spinner />
        </div>
      ) : (
        <div className="relative w-[700px] space-y-3 rounded-xl bg-white p-5 shadow-xl">
          {/* Close button */}
          <div
            className="absolute top-3 right-4 cursor-pointer rounded-md border-2 border-white p-1 text-xl font-bold text-slate-700 hover:bg-slate-100 active:border-indigo-700"
            onClick={closeModal}
          >
            <HiXMark className="stroke-1" />
          </div>

          {/* Title */}
          <h3 className="text-xl font-semibold text-slate-700">
            Confirm Checkout
          </h3>

          {/* Guest Info */}
          <div className="rounded-xl bg-gray-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-lg font-semibold">
              <HiOutlineUser className="h-[24px] w-[24px]" />
              <h4>Guest Details</h4>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between px-3">
                <div>
                  <small className="font-semibold">guestID</small>
                  <p className="mt-1.5 text-sm text-gray-500">#{guest._id}</p>
                </div>
                <div className="text-right">
                  <small className="font-semibold">Name</small>
                  <p className="text-md mt-1.5 text-gray-500">
                    {guest.userName}
                  </p>
                </div>
              </div>

              <div className="flex justify-between px-3">
                <div>
                  <small className="font-semibold">Email</small>
                  <p className="text-md mt-1.5 text-gray-500">{guest.email}</p>
                </div>
                <div className="text-right">
                  <small className="font-semibold">Country</small>
                  <p className="text-md mt-1.5 text-gray-500">
                    {guest.country}({guest.countryCode})
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="rounded-xl bg-gray-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-lg font-semibold">
              <PiListHeartLight className="h-[24px] w-[24px]" />
              <h4>Booking Summary</h4>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between px-3">
                <div>
                  <small className="font-semibold">BookingID</small>
                  <p className="mt-1.5 text-sm text-gray-500">#{booking._id}</p>
                </div>
                <div className="text-right">
                  <small className="font-semibold">Cabin</small>
                  <p className="text-md font-sono mt-1.5 text-gray-500">
                    {cabins.cabin}
                  </p>
                </div>
              </div>

              <div className="flex justify-between px-3">
                <div>
                  <small className="font-semibold">Date</small>
                  <p className="mt-1.5 text-sm text-gray-500">
                    {`${format(new Date(booking.startDate), "MMM dd yyyy")} - ${format(new Date(booking.endDate), "MMM dd yyyy")}`}{" "}
                    (
                    {differenceInCalendarDays(
                      new Date(booking.endDate),
                      new Date(booking.startDate),
                    )}{" "}
                    Nights)
                  </p>
                </div>
                <div className="text-right">
                  <small className="font-semibold">No of guests</small>
                  <p className="text-md font-sono mt-1.5 text-gray-500">
                    {booking.noOfUsers}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Status */}
          <div className={`mt-8 rounded-md bg-green-100 p-6`}>
            <div className={`flex items-center gap-2 *:text-green-800`}>
              <HiOutlineCurrencyDollar className="h-[24px] w-[24px]" />
              <h3 className="font-medium">Total price</h3>
              <p>${booking.totalSales}</p>
              <p className="ml-auto">Paid</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-gray-300 bg-white p-4 shadow-sm">
            <input
              type="checkbox"
              value={confirmCheckout}
              className="h-5 w-5 cursor-pointer text-white accent-green-400"
              onChange={(e) => setConfirmCheckout(e.target.checked)}
            />

            <label
              htmlFor="confirmCheckout"
              className="cursor-pointer text-sm font-medium text-gray-700 select-none"
            >
              I confirm that I am ready to check out.
            </label>
          </div>

          {/* Actions */}
          <div className="mt-6 flex justify-end gap-4">
            <button
              className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-slate-700 enabled:bg-slate-100"
              onClick={closeModal}
              disabled={mutation.isPending}
            >
              Cancel
            </button>
            <button
              className="cursor-pointer rounded-lg bg-green-700 px-4 py-2 font-medium text-white enabled:hover:bg-green-800"
              disabled={mutation.isPending}
              onClick={() =>
                mutation.mutate({
                  confirmation: confirmCheckout,
                })
              }
            >
              Confirm Checkout
            </button>
          </div>
        </div>
      )}
    </>
  );
}
