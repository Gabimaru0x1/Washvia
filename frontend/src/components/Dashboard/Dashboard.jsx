import { useOutletContext } from "react-router-dom";
import TopBar from './TopBar'
import Grid from './Grid'

const Dashboard = () => {
  const {
    userName,
    orders,
    ordersStatus,
    ordersError,
    onOpenPickupModal,
  } = useOutletContext();

  return (
    <div className="min-w-0 py-2 lg:py-1">
        <TopBar userName={userName} onSchedulePickup={onOpenPickupModal} />
        <section className="relative my-6 min-h-48 overflow-hidden rounded-2xl bg-primary sm:min-h-56">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_50%,rgba(247,243,234,0.12),transparent_38%)]" />
          <div className="absolute -right-10 top-1/2 hidden size-64 -translate-y-1/2 rounded-full border border-cream/10 shadow-[0_0_0_18px_rgba(247,243,234,0.025),0_0_0_42px_rgba(247,243,234,0.02)] sm:block" />
          <div className="absolute right-8 top-1/2 hidden size-44 -translate-y-1/2 rounded-full border border-cream/15 sm:block" />
          <div className="absolute right-24 top-1/2 hidden size-12 -translate-y-1/2 rounded-full border border-cream/20 sm:block" />
          <div className="relative flex min-h-48 max-w-xl flex-col justify-center px-6 py-7 text-cream sm:min-h-56 sm:px-9">
            <p className="mb-3 font-detail text-[10px] uppercase tracking-[0.22em] text-cream/65">
              A little more time for what matters
            </p>
            <h2 className="font-display text-4xl leading-[0.95] sm:text-5xl">
              Laundry day,
              <br />
              <span className="italic text-cream/80">beautifully handled.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-cream/75">
              Thoughtful care for the clothes you love, from pickup to fresh
              delivery.
            </p>
          </div>
        </section>
        <Grid
          orders={orders}
          ordersStatus={ordersStatus}
          ordersError={ordersError}
        />
    </div>
  )
}

export default Dashboard