import OrderStatusOverview from "./OrderStatusOverview";
import RecentOrders from "./RecentOrders";

const Grid = ({ orders, ordersStatus, ordersError }) => {
  return (
    <div className="grid grid-cols-12 gap-4 sm:gap-5">
      <OrderStatusOverview orders={orders} ordersStatus={ordersStatus} />
      <RecentOrders
        orders={orders}
        ordersStatus={ordersStatus}
        ordersError={ordersError}
      />
    </div>
  );
};

export default Grid;