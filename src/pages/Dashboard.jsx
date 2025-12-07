import { donations } from "../data/donation.js";
import { getTotalAmount, getDonorCount, getDailyTrends } from "../utils/calculateStats.js";
import StatsCard from "../components/StatsCard.jsx";
import DonationTable from "../components/DonationTable.jsx";
import DonationChart from "../components/DonationChart.jsx";

export default function Dashboard() {
  const totalAmount = getTotalAmount(donations);
  const totalDonors = getDonorCount(donations);
  const trendData = getDailyTrends(donations);

  return (
    <div className="space-y-10">
     
      <section>
        <h2 className="text-lg sm:text-xl font-semibold text-gray-700 tracking-wide mb-5">
          Overview
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatsCard label="Total Donations" value={`₹ ${totalAmount}`} highlight />
          <StatsCard label="Donors Count" value={totalDonors} />
          <StatsCard label="Latest Donation" value={`₹ ${donations[donations.length - 1].amount}`} />
        </div>
      </section>

   
      <section>
        <h2 className="text-lg sm:text-xl font-semibold text-gray-700 tracking-wide mb-5">
          Donation Trend
        </h2>

        <div className="bg-white px-4 py-6 rounded-xl shadow-sm border border-gray-100">
          <DonationChart data={trendData} />
        </div>
      </section>

   
      <section>
        <h2 className="text-lg sm:text-xl font-semibold text-gray-700 tracking-wide mb-5">
          Recent Donations
        </h2>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <DonationTable donations={donations} />
        </div>
      </section>
    </div>
  );
}
