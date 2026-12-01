import { LuCalendarClock, LuWashingMachine, LuTruck } from "react-icons/lu";

const StatCards = ({ orders = [], ordersStatus }) => {
  const statusCounts = orders.reduce((counts, order) => {
    const status = order.status?.trim().toLowerCase();

    if (status === "awaiting pickup") counts.awaitingPickup += 1;
    if (["picked_up", "scheduled", "in progress"].includes(status)) {
      counts.inProgress += 1;
    }
    if (status === "ready") counts.ready += 1;

    return counts;
  }, { awaitingPickup: 0, inProgress: 0, ready: 0 });

  return (
    <>
      <Card
        title="Awaiting Pickup"
        value={ordersStatus === "ready" ? statusCounts.awaitingPickup : "—"}
        Icon={LuCalendarClock}
      />
      <Card
        title="In Progress"
        value={ordersStatus === "ready" ? statusCounts.inProgress : "—"}
        Icon={LuWashingMachine}
      />
      <Card
        title="Ready for Delivery"
        value={ordersStatus === "ready" ? statusCounts.ready : "—"}
        Icon={LuTruck}
      />
    </>
  );
};

export default StatCards;

const Card = ({ title, value, Icon }) => {
  return (
    <div className="col-span-12 rounded-2xl border border-ash bg-white/45 p-4 sm:col-span-4 sm:p-5">
      <div className="flex items-center gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/8 text-primary">
          <Icon size={21} strokeWidth={1.6} />
        </span>

        <div>
          <h3 className="text-xs font-medium text-primary/60">{title}</h3>
          <p className="mt-1 font-display text-3xl leading-none text-primary">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
};
