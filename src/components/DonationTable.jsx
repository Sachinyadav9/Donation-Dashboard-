export default function DonationTable({ donations = [] }) {
  return (
    <table className="min-w-full text-sm text-left border-collapse">
      <thead>
        <tr className="bg-gray-100 text-gray-600 uppercase tracking-wider text-xs">
          <th className="py-3 px-4 border-b">Donor</th>
          <th className="py-3 px-4 border-b">Amount</th>
          <th className="py-3 px-4 border-b">Date</th>
        </tr>
      </thead>

      <tbody>
        {donations.map((entry) => (
          <tr
            key={entry.id}
            className="hover:bg-gray-50 transition-colors"
          >
            <td className="py-3 px-4 border-b text-gray-700">
              {entry.donor}
            </td>
            <td className="py-3 px-4 border-b font-medium text-purple-700">
              ₹ {entry.amount}
            </td>
            <td className="py-3 px-4 border-b text-gray-500">
              {entry.date}
            </td>
          </tr>
        ))}

        {donations.length === 0 && (
          <tr>
            <td colSpan={3} className="py-4 px-4 text-center text-gray-400">
              No donation records found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
