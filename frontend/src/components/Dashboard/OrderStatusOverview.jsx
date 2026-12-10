const OrderStatusOverview = ({ orders = [], ordersStatus }) => {
  const statusCounts = orders.reduce((counts, order) => {
    const status = order.status?.trim().toLowerCase();

    if (status === "awaiting pickup") counts.awaitingPickup += 1;
    if (["picked_up", "scheduled", "in progress"].includes(status)) {
      counts.inProgress += 1;
    }
    if (status === "ready") counts.ready += 1;

    return counts;
  }, { awaitingPickup: 0, inProgress: 0, ready: 0 });

  const statuses = [
    {
      title: "Awaiting pickup",
      value: ordersStatus === "ready" ? statusCounts.awaitingPickup : "—",
      dotClass: "bg-[#ff7a68]",
    },
    {
      title: "In progress",
      value: ordersStatus === "ready" ? statusCounts.inProgress : "—",
      dotClass: "bg-[#ffcf4a]",
    },
    {
      title: "Ready for delivery",
      value: ordersStatus === "ready" ? statusCounts.ready : "—",
      dotClass: "bg-[#72cfc1]",
    },
  ];

  return (
    <section
      aria-labelledby="order-status-title"
      className="col-span-12 rounded-2xl border-2 border-primary/15 bg-cream p-4 shadow-[4px_4px_0_rgba(23,63,59,0.1)] sm:p-5"
    >
      <h3
        id="order-status-title"
        className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/50"
      >
        Active
      </h3>
      <div className="mt-4 grid grid-cols-3 divide-x divide-primary/15">
        {statuses.map(({ title, value, dotClass }) => (
          <div
            key={title}
            className="min-w-0 px-3 first:pl-0 last:pr-0 sm:px-5"
          >
            <div className="flex min-h-8 items-center gap-1.5">
              <span
                aria-hidden="true"
                className={`size-1.5 shrink-0 rounded-full ${dotClass}`}
              />
              <p className="text-[12px] leading-tight text-primary/65 sm:text-sm">
                {title}
              </p>
            </div>
            <p className="mt-2 font-display text-3xl leading-none text-primary">
              {value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OrderStatusOverview;
