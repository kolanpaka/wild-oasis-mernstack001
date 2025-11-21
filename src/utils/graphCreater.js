import { subDays, format, addDays } from "date-fns";

export default function getTotalCheckIn(days, data) {
  const daysBack = format(subDays(new Date(), days), "yyyy/MM/dd");
  console.log(daysBack);
  const salesChart = Array.from({ length: days }, (_, index) => {
    const dateX = addDays(daysBack, index);
    console.log("datex", dateX);

    const { sales = 0, extraSales = 0 } =
      data.find((eachObj) => {
        return (
          format(eachObj._id, "yyyy/MM/dd") === format(dateX, "yyyy/MM/dd")
        );
      }) || {};

    return {
      date: format(dateX, "MMM dd"),
      Totalsales: sales,
      extraSales: extraSales,
    };
  });

  return {
    salesChart,
    salesSubject: `Sales from ${format(daysBack, "MMM dd yyyy")} — ${format(subDays(new Date(), 1), "MMM dd yyyy")}`,
  };
}
