import { useQuery } from "@tanstack/react-query";
import ReadCard from "../features/dashboard/ReadCard";
import Grid, { Col } from "../UI/Grid";
import { HiOutlineBriefcase } from "react-icons/hi";
import { GiCash } from "react-icons/gi";
import { HiOutlineCalendarDays } from "react-icons/hi2";
import { HiOutlineChartBar } from "react-icons/hi2";
import Spinner from "../UI/Spinner";
import TodayDashboard from "../features/dashboard/TodayDashboard";
import DurationSummary from "../features/dashboard/DurationSummary";
import SalesChart from "../features/dashboard/SalesChart";
import { useSearchParams } from "react-router-dom";
import DashboardNav from "../features/dashboard/DashboardNav";
import apiRequest from "../utils/apiRequest";
import graphCreater from "../utils/graphCreater";

export default function Dashboard() {
  const [searchParams] = useSearchParams();
  const duration = searchParams.get("duration");

  const { data, isPending, error, isError } = useQuery({
    queryKey: ["dashboard", duration],
    queryFn: () => apiRequest(`dashboard/${duration}`),
  });

  if (isError) {
    console.log(error);
  }

  if (isPending) {
    return <Spinner />;
  }

  const {
    dailyMovements,
    durationSummary,
    occupancyRate,
    salesByDate,
    totalBookings,
    totalCheckins,
  } = data.dashboardInsights[0];

  const { salesChart, salesSubject } = graphCreater(duration, salesByDate);

  console.log(data.dashboardInsights[0]);

  return (
    <div className="space-y-4">
      <DashboardNav />
      <Grid>
        <Col desktop={3}>
          <ReadCard
            LogoComponent={HiOutlineBriefcase}
            logobackground={"bg-orange-100"}
            logoColor={"text-orange-700"}
            infoKey="BOOKINGS"
            infoValue={totalBookings[0]?.totalbookings || 0}
          />
        </Col>
        <Col desktop={3}>
          <ReadCard
            LogoComponent={GiCash}
            logobackground={"bg-green-100"}
            logoColor={"text-green-700"}
            infoKey="Sales"
            infoValue={`$${totalCheckins[0]?.totalSales || 0}.00`}
          />
        </Col>
        <Col desktop={3}>
          <ReadCard
            LogoComponent={HiOutlineCalendarDays}
            logobackground={"bg-slate-100"}
            logoColor={"text-indigo-700"}
            infoKey="Check ins"
            infoValue={totalCheckins[0]?.totalCheckins || 0}
          />
        </Col>
        <Col desktop={3}>
          <ReadCard
            LogoComponent={HiOutlineChartBar}
            logobackground={"bg-amber-100"}
            logoColor={"text-amber-700"}
            infoKey="Occupancy rate"
            infoValue={`${occupancyRate[0]?.occupancyRate || 0}%`}
          />
        </Col>
      </Grid>

      <Grid className="mt-8">
        <Col desktop={6}>
          <TodayDashboard entries={dailyMovements} />
        </Col>
        <Col desktop={6}>
          <DurationSummary durationChart={durationSummary} />
        </Col>
      </Grid>

      <div className="pb-12">
        <SalesChart salesChart={salesChart} salesSubject={salesSubject} />
      </div>
    </div>
  );
}
