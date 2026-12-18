import Icon from "./Icon.jsx";

const GROUPS = [
  { label: "OVERVIEW", items: [["Home", "home"], ["Bookings", "calendar"], ["Messages", "message"], ["Analytics", "chart"]] },
  { label: "MAIN", items: [["Brands & Work", "briefcase", 3], ["DM Automation", "bolt"], ["Scheduling Posts", "schedule"]] },
  { label: "MORE", items: [["Wallet & Earnings", "wallet"], ["Learn & Earn", "book"]] },
];

const Avatar = ({ text }) => (
  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#18171D] text-xs font-medium text-white">
    {text}
  </span>
);

export default function Sidebar({ user, active = "Bookings", onNavigate }) {
  const first = user.first || "Karina";
  const last = user.last || "Dang";
  const handle = user.username || "aanya";

  return (
    <aside className="sticky top-0 flex h-screen w-52 shrink-0 flex-col bg-[#F4F5F9] px-3 py-4 text-[#353241]">
      <div className="flex items-center gap-2 px-1">
        <span className="size-5 rounded-md bg-[#18171D]" />
        <span className="text-sm font-semibold text-[#18171D]">Creators.app</span>
      </div>

      <p className="mb-2 mt-5 px-1 text-xs tracking-wide text-neutral-400">YOUR WEBSITE</p>
      <button className="flex w-full items-center gap-2 rounded-lg border border-[#E2E0E6] bg-white p-2 text-left">
        <Avatar text="AK" />
        <span className="min-w-0 flex-1 truncate text-xs">creators.app/{handle}</span>
        <Icon name="chevronRight" size={14} className="text-neutral-400" />
      </button>

      <nav className="mt-4 flex-1 overflow-y-auto">
        {GROUPS.map((g) => (
          <div key={g.label} className="mb-4">
            <p className="mb-1.5 px-1 text-xs tracking-wide text-neutral-400">{g.label}</p>
            {g.items.map(([label, icon, badge]) => (
              <button
                key={label}
                onClick={() => onNavigate?.(label)}
                className={`mb-0.5 flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-sm ${
                  label === active
                    ? "border border-[#E2E0E6] bg-white font-medium text-[#18171D]"
                    : "text-neutral-600 hover:bg-white/60"
                }`}
              >
                <Icon name={icon} size={15} className="text-neutral-500" />
                <span className="flex-1 text-left">{label}</span>
                {badge && (
                  <span className="grid size-4 place-items-center rounded-full bg-red-500 text-xs text-white">{badge}</span>
                )}
              </button>
            ))}
          </div>
        ))}
      </nav>

      <button className="flex items-center gap-2 rounded-lg border border-[#E2E0E6] bg-white p-2 text-left">
        <Avatar text={`${first[0]}${last[0]}`.toUpperCase()} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-xs font-medium text-[#18171D]">{first} {last}</span>
          <span className="block truncate text-xs text-neutral-400">
            {first.toLowerCase()}{last.toLowerCase()}.design@gmail.com
          </span>
        </span>
        <Icon name="chevronsUpDown" size={14} className="text-neutral-400" />
      </button>
    </aside>
  );
}