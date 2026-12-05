const AccountToggle = ({ userName }) => {
  return (
    <div className="mb-6 border-b border-ash/70 pb-5">
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-ash/70 bg-cream font-display text-lg text-primary">
          {userName?.charAt(0)?.toUpperCase() || "W"}
        </span>
        <div className="min-w-0">
          <span className="block truncate text-sm font-medium text-primary">
            {userName || "Your account"}
          </span>
          <span className="mt-0.5 block text-xs text-primary/70">
            Personal account
          </span>
        </div>
      </div>
    </div>
  );
};

export default AccountToggle;