import { LuArrowLeft } from "react-icons/lu";
import { Link, useLocation } from "react-router-dom";

function NotFound() {
  const { pathname } = useLocation();
  const section = pathname.split("/").find(Boolean);
  let destination;

  if (section === "admin") {
    destination = { to: "/admin", label: "Back to admin dashboard" };
  } else if (section === "dashboard") {
    destination = { to: "/dashboard", label: "Back to dashboard" };
  } else {
    destination = { to: "/", label: "Go to homepage" };
  }

  return (
    <main className="flex min-h-screen flex-col bg-cream px-5 text-primary">
      <header className="mx-auto w-full max-w-6xl py-6">
        <Link
          to="/"
          aria-label="Washvia home"
          className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
        >
          <span className="flex size-10 items-center justify-center rounded-xl border-2 border-primary bg-[#ffcf4a] font-display text-2xl leading-none text-primary shadow-[2px_2px_0_#173f3b]">
            W
          </span>
          <span>
            <span className="block font-display text-xl leading-none tracking-tight text-primary">
              washvia
            </span>
            <span className="mt-1 block font-detail text-[9px] uppercase tracking-[0.2em] text-primary/60">
              garment care
            </span>
          </span>
        </Link>
      </header>

      <section
        aria-labelledby="not-found-title"
        className="flex flex-1 items-center justify-center pb-16 text-center"
      >
        <div className="w-full max-w-2xl rounded-[1.75rem] border-2 border-primary bg-white p-6 shadow-[6px_6px_0_rgba(23,63,59,0.14)] sm:p-10">
          <p className="mx-auto w-fit rounded-full border border-primary/15 bg-[#72cfc1]/25 px-3 py-1.5 font-detail text-[10px] font-medium uppercase tracking-[0.16em] text-primary/70">
            Error · 404
          </p>
          <h1
            id="not-found-title"
            className="mt-5 font-subtitle text-7xl font-black leading-none tracking-[-0.07em] text-primary sm:text-8xl"
          >
            404
          </h1>
          <p className="mt-4 font-subtitle text-xl font-bold tracking-tight sm:text-2xl">
            We couldn’t find that page.
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-primary/65">
            Check the address, or head back to a page that’s ready for you.
          </p>
          <Link
            to={destination.to}
            className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-primary bg-[#ff7a68] px-5 py-3 text-sm font-semibold text-primary shadow-[3px_3px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            <LuArrowLeft size={16} aria-hidden="true" />
            {destination.label}
          </Link>
        </div>
      </section>
    </main>
  );
}

export default NotFound;
