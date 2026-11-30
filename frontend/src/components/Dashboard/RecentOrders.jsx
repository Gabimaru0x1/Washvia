import { FiArrowUpRight } from "react-icons/fi";

const RecentOrders = () => {
  return (
    <div className="col-span-12 pt-4 rounded-lg border border-stone-300">
      <div className="mb-4 px-4 flex items-center justify-between">
        <h3 className="flex items-center gap-1 5 font-medium">Recent washes</h3>
        <button className="text-sm text-primary hover:underline">
          View all
        </button>
      </div>
      <table className="w-full table-auto border-collapse">
        <TableHead />

        <tbody>
          <TableRow
            WashID="#WV-1025"
            sku="Pro 1 Month"
            date="Aug 2nd"
            price="$9.75"
          />
          <TableRow
            WashID="#WV-1024"
            sku="Pro 3 Month"
            date="Aug 2nd"
            price="$21.25"
          />
          <TableRow
            WashID="#WV-1018"
            sku="Pro 1 Year"
            date="Aug 1st"
            price="$94.75"
          />
          <TableRow
            WashID="#WV-1012"
            sku="Pro 1 Month"
            date="Aug 1st"
            price="$9.44"
          />
        </tbody>
      </table>
    </div>
  );
};

export default RecentOrders;

const TableHead = () => {
  return (
    <thead>
      <tr className="text-sm font-normal border-y border-stone-300 bg-stone-100 text-stone-500">
        <th className="text-start pl-4">Wash ID</th>
        <th className="text-start p-1.5">Estimated delivery</th>
        <th className="text-start p-1.5">Status</th>
        <th className="text-start p-1.5">Cost</th>
        <th className="text-start p-1.5"></th>
      </tr>
    </thead>
  );
};

const TableRow = ({ WashID, sku, date, price, order }) => {
  return (
    <tr className="text-sm border-y border-stone-300 last:border-y-0">
      <td className="py-1.5 pl-4 pr-1.5">
        <button
          type="button"
          className="text-primary underline flex items-center gap-1"
        >
          {WashID} <FiArrowUpRight />
        </button>
      </td>
      <td className="py-1.5 pl-1.5 pr-4">{sku}</td>
      <td className="py-1.5 pl-1.5 pr-4">{date}</td>
      <td className="py-1.5 pl-1.5 pr-4">{price}</td>
      <td className="w-8">
        <button className="whitespace-nowrap rounded px-4 py-1 text-sm hover:bg-stone-200">
          View details
        </button>
      </td>
    </tr>
  );
};
