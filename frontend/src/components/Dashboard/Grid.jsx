import OrderStatusOverview from "./OrderStatusOverview";
import RecentOrders from "./RecentOrders";

const Grid = ({ orders, ordersStatus, ordersError }) => {
  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="col-span-12 flex items-end justify-between">
        {/* <div>
          <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/50">
            At a glance
          </p>
          <h2 className="mt-1 font-display text-3xl leading-none text-primary">
            Your laundry
          </h2>
        </div> */}
      </div>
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