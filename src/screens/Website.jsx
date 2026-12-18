
import { useState } from "react";

import { Button } from "@mui/material";

import LanguageOutlined from "@mui/icons-material/LanguageOutlined";
import EditOutlined from "@mui/icons-material/EditOutlined";
import AutoAwesomeOutlined from "@mui/icons-material/AutoAwesomeOutlined";
import ImageOutlined from "@mui/icons-material/ImageOutlined";
import PersonOutline from "@mui/icons-material/PersonOutline";
import LinkOutlined from "@mui/icons-material/LinkOutlined";
import MailOutline from "@mui/icons-material/MailOutline";

const COLORS = [
  { name: "Purple", value: "#5B2EFF" },
  { name: "Charcoal", value: "#111111" },
  { name: "Orange", value: "#F04B16" },
  { name: "Red", value: "#E52424" },
];

const FONTS = [
  { name: "Geist", css: "Geist, sans-serif" },
  { name: "Figtree", css: "Figtree, sans-serif" },
  { name: "DM Sans", css: "'DM Sans', sans-serif" },
  { name: "Urbanist", css: "Urbanist, sans-serif" },
];

const FEATURES = [
  {
    icon: ImageOutlined,
    text: "Post exclusive content for your subscribers",
  },
  {
    icon: MailOutline,
    text: "Sell memberships & one-off unlocks",
  },
  {
    icon: LinkOutlined,
    text: "Replace every other bio link with this one",
  },
];

export default function Website({
  user = {},
  onBack,
  onContinue,
}) {
  const [color, setColor] = useState(COLORS[0].value);
  const [font, setFont] = useState(FONTS[0]);

  const [activeTab, setActiveTab] = useState("Home");

  const name = `${user?.first || "Maya"} ${user?.last || "Chen"}`;

  const username = user?.username || "maya";

  const handleContinue = () => {
    if (onContinue) {
      onContinue();
    }
  };

  return (
    <div className="min-h-screen w-full bg-white px-4 py-8 sm:px-6">

      <div className="mx-auto w-full max-w-[1440px]">

        {/* PAGE HEADING */}
        <div className="mb-6 text-center">

          <h1 className="text-xl font-bold tracking-tight text-[#292933] sm:text-2xl">
            Here's your website
          </h1>

          <p className="mt-1 text-xs text-[#777780] sm:text-sm">
            Preview and customize the look — you can always change this later.
          </p>

        </div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[1.45fr_0.95fr]">

          {/* LEFT: WEBSITE PREVIEW */}
          <div
            className="min-w-0 overflow-hidden rounded-xl border border-[#E8E8EC] bg-white shadow-sm"
            style={{ fontFamily: font.css }}
          >

            {/* BROWSER HEADER */}
            <div className="flex h-10 items-center gap-3 border-b border-[#EEEEF0] bg-[#F8F8F8] px-3">

              <div className="flex shrink-0 items-center gap-1.5">
                {["#D8D8D8", "#D8D8D8", "#D8D8D8"].map((c, i) => (
                  <span
                    key={i}
                    className="size-2 rounded-full"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>

              <div className="flex min-w-0 items-center gap-1 rounded-full bg-white px-3 py-1 text-[9px] text-[#777777]">
                <LanguageOutlined sx={{ fontSize: 10 }} />
                <span className="truncate">
                  creators.app/{username}
                </span>
              </div>

            </div>

            {/* WEBSITE NAVIGATION */}
            <div className="flex h-9 items-center justify-between border-b border-[#F0F0F0] px-3 sm:px-5">

              <div className="flex items-center gap-4 text-[9px] font-medium text-[#555555]">
                {["Home", "Exclusive"].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`transition-colors ${
                      activeTab === tab
                        ? "font-bold text-[#222222]"
                        : "text-[#777777]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">

                <button className="text-[9px] text-[#333333]">
                  Log In
                </button>

                <button
                  className="rounded px-3 py-1 text-[9px] font-semibold text-white"
                  style={{ backgroundColor: color }}
                >
                  Join
                </button>

                <span className="text-[10px] text-[#777777]">
                  ⋮
                </span>

              </div>
            </div>

            {/* WEBSITE BODY */}
            <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-[0.88fr_1.65fr_0.85fr] sm:gap-2 sm:p-4">

              {/* CREATOR PROFILE */}
              <div className="min-w-0">

                {/* Profile Photo */}
                <div className="relative">

                  <div className="h-40 overflow-hidden rounded-xl bg-[#E5E5E5] sm:h-32 lg:h-40">

                    {user?.photo ? (
                      <img
                        src={user.photo}
                        alt={name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#D8D6D0] to-[#A9A9A9]">
                        <PersonOutline
                          sx={{
                            fontSize: 55,
                            color: "#FFFFFF",
                          }}
                        />
                      </div>
                    )}

                  </div>

                  {/* Avatar */}
                  <div
                    className="absolute -bottom-5 left-1/2 flex size-10 -translate-x-1/2 items-center justify-center overflow-hidden rounded-full border-[3px] bg-white text-xs font-bold text-white"
                    style={{ borderColor: color, backgroundColor: color }}
                  >
                    {user?.photo ? (
                      <img
                        src={user.photo}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      name.charAt(0)
                    )}
                  </div>

                </div>

                {/* Creator Information */}
                <div className="pt-7 text-center">

                  <h3 className="text-[11px] font-bold text-[#252525]">
                    {name}
                  </h3>

                  <p className="mt-0.5 text-[9px] text-[#888888]">
                    @{username}
                  </p>

                  <p className="mt-2 text-[9px] leading-relaxed text-[#777777]">
                    Creator sharing lifestyle, creativity and exclusive content.
                  </p>

                  {/* Profile Buttons */}
                  <div className="mt-3 flex items-center gap-1.5">

                    <button
                      className="flex-1 rounded-md px-2 py-2 text-[9px] font-semibold text-white"
                      style={{ backgroundColor: color }}
                    >
                      Send Enquiry
                    </button>

                    <button className="flex-1 rounded-md border border-[#EEEEEE] bg-white px-2 py-2 text-[9px] text-[#444444]">
                      Connect
                    </button>

                  </div>

                  {/* Highlights */}
                  <div className="mt-4 rounded-lg bg-[#F7F7F7] p-2 text-left">

                    <p className="text-[10px] font-bold text-[#333333]">
                      Highlights
                    </p>

                    <div className="mt-3 flex justify-between text-[8px] text-[#888888]">
                      <span>Posts</span>
                      <span>Videos</span>
                      <span>Stories</span>
                    </div>

                  </div>

                </div>
              </div>

              {/* MAIN CONTENT PREVIEW */}
              <div className="min-w-0">

                {/* Categories */}
                <div className="mb-2 flex items-center gap-2">

                  <span
                    className="rounded-full px-2 py-1 text-[8px] font-semibold text-white"
                    style={{ backgroundColor: color }}
                  >
                    All
                  </span>

                  <span className="text-[8px] text-[#777777]">
                    Members Only
                  </span>

                  <span className="text-[8px] text-[#777777]">
                    Public
                  </span>

                </div>

                {/* Post Title */}
                <h3 className="mb-2 text-[10px] font-bold text-[#333333]">
                  Recent
                </h3>

                {/* Post Image Grid */}
                <div className="grid grid-cols-3 gap-1 overflow-hidden rounded-lg">

                  <div className="col-span-2 row-span-2 flex h-32 items-center justify-center bg-[#D8D8D8] sm:h-32 lg:h-36">
                    <ImageOutlined sx={{ fontSize: 18, color: "#888888" }} />
                  </div>

                  <div className="flex h-[63px] items-center justify-center bg-[#D8D8D8]">
                    <ImageOutlined sx={{ fontSize: 15, color: "#888888" }} />
                  </div>

                  <div className="flex h-[63px] items-center justify-center bg-[#D8D8D8]">
                    <ImageOutlined sx={{ fontSize: 15, color: "#888888" }} />
                  </div>

                </div>

                <h4 className="mt-3 text-[9px] font-semibold text-[#333333]">
                  Sunday market haul – what's in my creative bag this week
                </h4>

                <p className="mt-2 text-[9px] leading-relaxed text-[#777777]">
                  Here's a little look into my latest creative journey.
                  Sharing my favorite moments, inspiration and behind-the-scenes
                  updates with you.
                </p>

                <p className="mt-2 text-[9px] leading-relaxed text-[#777777]">
                  These are the things I love creating and sharing with my
                  community. Stay tuned for more exclusive content.
                </p>

                {/* Additional Images */}
                <div className="mt-3 grid grid-cols-2 gap-1">

                  <div className="flex h-24 items-center justify-center rounded bg-[#D5D5D5]">
                    <ImageOutlined sx={{ fontSize: 16, color: "#888888" }} />
                  </div>

                  <div className="grid grid-rows-2 gap-1">

                    <div className="flex items-center justify-center rounded bg-[#D5D5D5]">
                      <ImageOutlined sx={{ fontSize: 14, color: "#888888" }} />
                    </div>

                    <div className="flex items-center justify-center rounded bg-[#D5D5D5]">
                      <ImageOutlined sx={{ fontSize: 14, color: "#888888" }} />
                    </div>

                  </div>

                </div>

                <p className="mt-2 text-[8px] text-[#888888]">
                  Studio shoot
                </p>

              </div>

              {/* SUBSCRIPTIONS */}
              <div className="flex min-w-0 flex-col gap-3">

                {/* Subscription Banner */}
                <div
                  className="flex min-h-[125px] flex-col justify-between rounded-xl p-3 text-white"
                  style={{ backgroundColor: color }}
                >

                  <div>
                    <p className="text-[8px] opacity-80">
                      CREATOR MEMBERSHIP
                    </p>

                    <h3 className="mt-3 text-[11px] font-bold">
                      Live Q&A: Building a Slow Morning Routine
                    </h3>
                  </div>

                  <button className="mt-3 w-fit rounded bg-white px-3 py-1 text-[8px] font-semibold text-[#222222]">
                    Get Exclusive
                  </button>

                </div>

                {/* Subscription Cards */}
                <div className="rounded-lg bg-[#F4F4F4] p-2">

                  <div className="flex items-center justify-between">
                    <h4 className="text-[9px] font-bold text-[#333333]">
                      Subscriptions
                    </h4>

                    <span className="text-[8px] text-[#777777]">
                      View all
                    </span>
                  </div>

                  <p className="mt-3 text-[8px] text-[#888888]">
                    Community
                  </p>

                  <p className="mt-1 text-[11px] font-bold text-[#333333]">
                    ₹199<span className="text-[8px] font-normal">/mo</span>
                  </p>

                  <button
                    className="mt-2 w-full rounded-md py-1.5 text-[9px] font-semibold text-white"
                    style={{ backgroundColor: color }}
                  >
                    Subscribe
                  </button>

                </div>

                <div className="rounded-lg bg-[#F4F4F4] p-2">

                  <p className="text-[8px] text-[#888888]">
                    Inner Circle
                  </p>

                  <p className="mt-1 text-[11px] font-bold text-[#333333]">
                    ₹599<span className="text-[8px] font-normal">/mo</span>
                  </p>

                  <button
                    className="mt-2 w-full rounded-md py-1.5 text-[9px] font-semibold text-white"
                    style={{ backgroundColor: color }}
                  >
                    Subscribe
                  </button>

                </div>

              </div>

            </div>
          </div>

          {/* RIGHT: CUSTOMIZATION PANEL */}
          <aside className="flex min-w-0 flex-col gap-3">

            {/* MAKE IT YOURS CARD */}
            <div className="rounded-xl border border-[#E8E8EC] bg-white p-4 shadow-sm sm:p-5">

              <h2 className="text-sm font-bold text-[#292933]">
                Make it yours
              </h2>

              <p className="mt-3 text-[11px] text-[#777780]">
                Pick a look for your site. You can change this anytime.
              </p>

              {/* COLOR OPTIONS */}
              <p className="mb-3 mt-5 text-[11px] font-medium text-[#666666]">
                Color
              </p>

              <div className="flex flex-wrap items-center gap-4">

                {COLORS.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c.value)}
                    aria-label={`Select ${c.name} color`}
                    aria-pressed={color === c.value}
                    className="group flex flex-col items-center gap-2"
                  >

                    <span
                      className={`size-6 rounded-full transition-all ${
                        color === c.value
                          ? "outline outline-2 outline-offset-2"
                          : ""
                      }`}
                      style={{
                        backgroundColor: c.value,
                        outlineColor: c.value,
                      }}
                    />

                    <span className="text-[9px] text-[#777777]">
                      {c.name}
                    </span>

                  </button>
                ))}

              </div>

              {/* FONT OPTIONS */}
              <p className="mb-3 mt-6 text-[11px] font-medium text-[#666666]">
                Font
              </p>

              <div className="flex flex-col gap-2">

                {FONTS.map((f) => (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() => setFont(f)}
                    aria-pressed={font.name === f.name}
                    className={`flex h-10 items-center gap-3 rounded-lg border px-3 text-left transition-all ${
                      font.name === f.name
                        ? "border-[#555555] bg-[#F4F4F4] ring-1 ring-[#555555]"
                        : "border-[#EEEEEE] bg-[#F5F5F5] hover:border-[#BBBBBB]"
                    }`}
                  >

                    <span
                      className="text-sm font-medium text-[#555555]"
                      style={{ fontFamily: f.css }}
                    >
                      Aa
                    </span>

                    <span
                      className="text-xs text-[#555555]"
                      style={{ fontFamily: f.css }}
                    >
                      {f.name}
                    </span>

                  </button>
                ))}

              </div>

            </div>

            {/* FEATURES CARD */}
            <div className="rounded-xl border border-[#E8E8EC] bg-white p-4 shadow-sm sm:p-5">

              <div className="flex flex-col gap-4">

                {FEATURES.map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="flex items-center gap-3"
                  >

                    <Icon
                      sx={{
                        fontSize: 16,
                        color: "#777780",
                      }}
                    />

                    <p className="text-[11px] text-[#666666]">
                      {text}
                    </p>

                  </div>
                ))}

              </div>

            </div>

          </aside>

        </div>

        {/* BOTTOM ACTION BUTTONS */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">

          <Button
            variant="contained"
            disableElevation
            onClick={handleContinue}
            sx={{
              minWidth: "auto",
              height: "40px",
              padding: "0 20px",
              borderRadius: "6px",
              backgroundColor: color,
              color: "#FFFFFF",
              fontFamily: "Inter, sans-serif",
              fontSize: "12px",
              fontWeight: 600,
              textTransform: "none",
              boxShadow: "none",

              "&:hover": {
                backgroundColor: color,
                filter: "brightness(0.9)",
                boxShadow: "none",
              },
            }}
          >
            Complete Building the Website
          </Button>

          <Button
            variant="outlined"
            disableRipple
            onClick={onBack}
            sx={{
              minWidth: "auto",
              height: "40px",
              padding: "0 20px",
              borderRadius: "6px",
              border: "1px solid #E5E5E5",
              backgroundColor: "#FAFAFA",
              color: "#555555",
              fontFamily: "Inter, sans-serif",
              fontSize: "12px",
              fontWeight: 500,
              textTransform: "none",

              "&:hover": {
                backgroundColor: "#F3F3F3",
                borderColor: "#DDDDDD",
              },
            }}
          >
            Skip to Dashboard
          </Button>

        </div>

      </div>

    </div>
  );
}
