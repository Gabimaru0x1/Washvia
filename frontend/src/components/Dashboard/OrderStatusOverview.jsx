const OrderStatusOverview = ({
  orders = [],
  ordersStatus,
  summaryCounts,
}) => {
  const calculatedCounts = orders.reduce((counts, order) => {
    const status = order.status?.trim().toLowerCase();

    if (status === "awaiting pickup") counts.awaitingPickup += 1;
    if (["picked_up", "picked up", "scheduled", "in progress"].includes(status)) {
      counts.inProgress += 1;
    }
    if (status === "ready") counts.ready += 1;

    return counts;
  }, { awaitingPickup: 0, inProgress: 0, ready: 0 });
  const statusCounts = summaryCounts || calculatedCounts;

  const statuses = [
    {
      title: "Awaiting pickup",
      value: ordersStatus === "ready" ? statusCounts.awaitingPickup : "—",
      dotClass: "bg-[#8068c8]",
      cardClass: "bg-[#f1edff]",
    },
    {
      title: "In progress",
      value: ordersStatus === "ready" ? statusCounts.inProgress : "—",
      dotClass: "bg-[#ffcf4a]",
      cardClass: "bg-[#ffcf4a]/35",
    },
    {
      title: "Ready for delivery",
      value: ordersStatus === "ready" ? statusCounts.ready : "—",
      dotClass: "bg-[#72cfc1]",
      cardClass: "bg-[#72cfc1]/25",
    },
  ];

  return (
    <section
      aria-labelledby="order-status-title"
      className="col-span-12 rounded-[1.75rem] border-2 border-primary bg-cream p-4 shadow-[5px_5px_0_rgba(23,63,59,0.12)] sm:p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <h3
          id="order-status-title"
          className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/55"
        >
          Wash status
        </h3>
        <span className="rounded-full border border-primary/15 bg-white px-3 py-1 font-detail text-[9px] uppercase tracking-[0.12em] text-primary/60">
          At a glance
        </span>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
        {statuses.map(({ title, value, dotClass, cardClass }) => (
          <div
            key={title}
            className={`min-w-0 rounded-2xl border-2 border-primary/10 p-3 sm:p-4 ${cardClass}`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`size-2 shrink-0 rounded-full ring-2 ring-white ${dotClass}`}
                />
                <p className="text-xs font-medium leading-tight text-primary/75 sm:text-sm">
                  {title}
                </p>
              </div>
              <p className="shrink-0 font-subtitle text-3xl font-black leading-none text-primary sm:text-4xl">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OrderStatusOverview;
