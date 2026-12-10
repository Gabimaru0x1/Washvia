const AccountToggle = ({ userName, role = "user" }) => {
  return (
    <div className="mb-6 rounded-2xl border border-primary/10 bg-[#72cfc1]/35 p-3">
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-primary/15 bg-[#ffcf4a] font-display text-lg text-primary">
          {userName?.charAt(0)?.toUpperCase() || "W"}
        </span>
        <div className="min-w-0">
          <span className="block truncate text-sm font-medium text-primary">
            {userName || "Your account"}
          </span>
          <span className="mt-0.5 block text-xs text-primary/70">
            {role === "admin" ? "Administrator" : "Personal account"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AccountToggle;