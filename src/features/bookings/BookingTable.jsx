import { useQuery } from "@tanstack/react-query";
import Table from "../../UI/Table";
import Spinner from "../../UI/Spinner";
import Booking from "./Booking";
import apiRequest from "./../../utils/apiRequest";
import { useSearchParams } from "react-router-dom";
import BookingFooter from "./BookingFooter";
import pagenation from "../../utils/pagenation";

export default function BookingTable() {
  const [searchParams, setSearchParams] = useSearchParams();
  // const navigate = useNavigate();
  const page = Number(searchParams.get("page") || 1);
  const bookingStatus = searchParams.get("phase");
  const sortBy = searchParams.get("sortBy");

  // console.log(page, bookingStatus, sortBy);

  const { data, status, error } = useQuery({
    queryKey: ["bookings", { page, bookingStatus, sortBy }],
    queryFn: async function () {
      const { bookings, totalLength } = await apiRequest(
        `bookings?phase=${bookingStatus}&page=${page}&sortBy=${sortBy}`,
      );
      console.log({ totalBookings: totalLength, bookings });
      return { totalBookings: totalLength, bookings };
    },
  });

  if (status == "pending") {
    return <Spinner />;
  }

  const pages = pagenation(data?.totalBookings || 0, 10);
  console.log(pages);

  // if ((page < 0 || page >= pages.length) && data.totalBookings > 0) {
  //   return <Navigate to="/bookings" />;
  // }

  function nextPage() {
    // navigate(`/bookings?page=${page + 1}`);
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set("page", page + 1);
      return params;
    });
  }
  function prevPage() {
    // navigate(`/bookings?page=${page - 1}`);
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set("page", page - 1);
      return params;
    });
  }

  return (
    <div className="space-y-4">
      <Table className="">
        <Table.Header>
          <Table.Head className="col-span-1">Cabin</Table.Head>
          <Table.Head className="col-span-3">Guest</Table.Head>
          <Table.Head className="col-span-3">Dates</Table.Head>
          <Table.Head className="col-span-2">Status</Table.Head>
          <Table.Head className="col-span-2">Amount</Table.Head>
          <Table.Head className="col-span-1"></Table.Head>
        </Table.Header>
        <Table.Body className="text-slate-700">
          {status === "error" ? (
            <div className="m-auto my-12 w-[50%] space-y-3">
              <p>Something went wrong while fetching the data from API 🙂</p>
              <p className="text-red-400">Reason : {error.message}</p>
            </div>
          ) : data.totalBookings == 0 ? (
            <div className="my-16 text-center text-lg text-slate-700">
              <p>
                No bookings found. Please wait for a guest <br /> to book the
                cabin.
              </p>
            </div>
          ) : (
            <>
              {data.bookings?.map((eachRow) => (
                <Booking tableRow={eachRow} key={eachRow._id} />
              ))}
              <BookingFooter
                nextPage={nextPage}
                start={pages[page - 1][0]}
                end={pages[page - 1][1]}
                prevPage={prevPage}
                totalBookings={data.totalBookings}
              />
            </>
          )}
        </Table.Body>
      </Table>
    </div>
  );
}
