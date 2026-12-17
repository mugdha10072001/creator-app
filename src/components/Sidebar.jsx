import HomeOutlined from "@mui/icons-material/HomeOutlined";
import CalendarMonthOutlined from "@mui/icons-material/CalendarMonthOutlined";
import ChatBubbleOutlineOutlined from "@mui/icons-material/ChatBubbleOutlineOutlined";
import BarChartOutlined from "@mui/icons-material/BarChartOutlined";
import WorkOutlineOutlined from "@mui/icons-material/WorkOutlineOutlined";
import BoltOutlined from "@mui/icons-material/BoltOutlined";
import EventNoteOutlined from "@mui/icons-material/EventNoteOutlined";
import AccountBalanceWalletOutlined from "@mui/icons-material/AccountBalanceWalletOutlined";
import MenuBookOutlined from "@mui/icons-material/MenuBookOutlined";
import ChevronRight from "@mui/icons-material/ChevronRight";
import ExpandMore from "@mui/icons-material/ExpandMore";

const GROUPS = [
  {
    label: "OVERVIEW",
    items: [
      ["Home", HomeOutlined],
      ["Bookings", CalendarMonthOutlined],
      ["Messages", ChatBubbleOutlineOutlined],
      ["Analytics", BarChartOutlined],
    ],
  },
  {
    label: "MAIN",
    items: [
      ["Brands & Work", WorkOutlineOutlined, 3],
      ["DM Automation", BoltOutlined],
      ["Scheduling Posts", EventNoteOutlined],
    ],
  },
  {
    label: "MORE",
    items: [
      ["Wallet & Earnings", AccountBalanceWalletOutlined],
      ["Learn & Earn", MenuBookOutlined],
    ],
  },
];

const Avatar = ({ text }) => (
  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#18171D] text-xs font-semibold text-white">
    {text}
  </span>
);

export default function Sidebar({
  user = {},
  active = "Bookings",
  onNavigate,
}) {
  const first = user?.first || "User";
  const last = user?.last || "";
  const handle = user?.username || "username";

  const initials = `${first[0] || ""}${last[0] || ""}`.toUpperCase();

  const email =
    user?.email || `${handle.toLowerCase()}@gmail.com`;

  return (
    <aside className="sticky top-0 flex h-screen w-48 shrink-0 flex-col bg-[#F4F5F9] px-3 py-4">

      {/* Logo */}
      <div className="flex items-center gap-2 px-1">
        <span className="size-5 rounded-md bg-[#18171D]" />
        <span className="text-sm font-semibold text-slate-800">
          Creators.app
        </span>
      </div>

      {/* Website */}
      <p className="mb-2 mt-6 px-1 text-xs tracking-widest text-neutral-400">
        YOUR WEBSITE
      </p>

      <button
        type="button"
        className="flex w-full items-center gap-2 rounded-lg border border-neutral-200 bg-white p-2 text-left"
      >
        <Avatar text={initials || "U"} />

        <span className="min-w-0 flex-1 truncate text-xs text-neutral-700">
          creators.app/{handle}
        </span>

        <ChevronRight
          sx={{ fontSize: 16 }}
          className="text-neutral-400"
        />
      </button>

      {/* Navigation */}
      <nav className="mt-4 flex-1 overflow-y-auto">
        {GROUPS.map((group) => (
          <div key={group.label} className="mb-4">

            <p className="mb-1.5 px-1 text-xs tracking-widest text-neutral-400">
              {group.label}
            </p>

            {group.items.map(([label, Icon, badge]) => (
              <button
                key={label}
                type="button"
                onClick={() => onNavigate?.(label)}
                className={`mb-0.5 flex h-9 w-full items-center gap-2 rounded-lg px-2 text-xs ${
                  label === active
                    ? "border border-neutral-200 bg-white font-semibold text-neutral-900"
                    : "text-neutral-600 hover:bg-white/60"
                }`}
              >
                <Icon
                  sx={{ fontSize: 16 }}
                  className="text-neutral-500"
                />

                <span className="flex-1 text-left">
                  {label}
                </span>

                {badge && (
                  <span className="grid size-4 place-items-center rounded-full bg-red-500 text-xs text-white">
                    {badge}
                  </span>
                )}
              </button>
            ))}

          </div>
        ))}
      </nav>

      {/* Logged-in User Profile */}
      <button
        type="button"
        className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-white p-2 text-left"
      >
        <Avatar text={initials || "U"} />

        <span className="min-w-0 flex-1">
          <span className="block truncate text-xs font-medium text-neutral-800">
            {first} {last}
          </span>

          <span className="block truncate text-xs text-neutral-400">
            {email}
          </span>
        </span>

        <ExpandMore
          sx={{ fontSize: 16 }}
          className="text-neutral-400"
        />
      </button>

    </aside>
  );
}