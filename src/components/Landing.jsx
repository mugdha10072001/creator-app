
import { Button } from "@mui/material";

export default function Landing({ onSignIn, onJoin }) {
  return (
    <div className="min-h-screen w-full bg-white font-['Inter',sans-serif] text-[#333333]">

      {/* Header */}
      <header className="flex h-12 w-full items-center justify-between border-b border-[#eeeeee] bg-white px-5 md:px-8">

        {/* Logo Placeholder */}
        <div className="h-[18px] w-[82px] shrink-0 bg-[#dedede]" />

        {/* Navigation */}
        <nav className="hidden items-center gap-7 text-[11px] font-normal text-[#666666] md:flex">
          {[1, 2, 3, 4].map((n) => (
            <a
              key={n}
              href={`#nav-${n}`}
              className="cursor-pointer transition-colors hover:text-black"
            >
              Nav {n}
            </a>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="flex shrink-0 items-center gap-2">

          {/* Sign In */}
          <Button
            size="small"
            color="inherit"
            onClick={onSignIn}
            disableRipple
            sx={{
              minWidth: "auto",
              height: "30px",
              padding: "5px 8px",
              color: "#333333",
              fontFamily: "Inter, sans-serif",
              fontSize: "11px",
              fontWeight: 400,
              lineHeight: 1.5,
              textTransform: "none",
              borderRadius: "3px",
              boxShadow: "none",
              whiteSpace: "nowrap",
            }}
          >
            Sign In
          </Button>

          {/* Join as a Creator */}
          <Button
            size="small"
            variant="contained"
            onClick={onJoin}
            disableElevation
            disableRipple
            sx={{
              minWidth: "auto",
              height: "30px",
              padding: "6px 14px",
              backgroundColor: "#333333",
              color: "#ffffff",
              fontFamily: "Inter, sans-serif",
              fontSize: "11px",
              fontWeight: 400,
              lineHeight: 1.5,
              textTransform: "none",
              border: "1px solid #333333",
              borderRadius: "3px",
              boxShadow: "none",
              whiteSpace: "nowrap",

              "&:hover": {
                backgroundColor: "#555555",
                borderColor: "#555555",
                boxShadow: "none",
              },
            }}
          >
            Join as a Creator
          </Button>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="mx-auto w-full px-5 pb-10 pt-[72px] text-center">

        {/* Eyebrow Text */}
        <p className="mb-4 text-[9px] font-normal tracking-[1.5px] text-[#999999]">
          PLACEHOLDER EYEBROW TEXT
        </p>

        {/* Main Heading */}
        <h1
          className="
            mx-auto mb-4
            w-full max-w-[760px]
            font-['Inter',sans-serif]
            text-[36px] font-bold
            leading-[1]
            tracking-normal
            text-[#333333]
            md:text-[48px]
          "
        >
          Lo-Fi Dummy Headline Goes Here
        </h1>

        {/* Supporting Description */}
        <p className="
          mx-auto mb-3
          w-full max-w-[420px]
          text-[13px] font-normal
          leading-[18px]
          text-[#888888]
        ">
          Placeholder supporting copy for the dummy landing page. This
          text stands in for real messaging until content is finalized.
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center justify-center gap-2">

          {/* Get Started */}
          <Button
            variant="contained"
            size="small"
            disableElevation
            disableRipple
            sx={{
              boxSizing: "border-box",
              height: "32px",
              minWidth: "94px",
              padding: "0 12px",
              backgroundColor: "#555555",
              color: "#ffffff",
              fontFamily: "Inter, sans-serif",
              fontSize: "10px",
              fontWeight: 400,
              lineHeight: 1.5,
              textTransform: "none",
              border: "1px solid #b3b3b3",
              borderRadius: "2px",
              boxShadow: "none",

              "&:hover": {
                backgroundColor: "#444444",
                borderColor: "#999999",
                boxShadow: "none",
              },
            }}
          >
            Get Started
          </Button>

          {/* Learn More */}
          <Button
            variant="outlined"
            size="small"
            disableRipple
            sx={{
              boxSizing: "border-box",
              height: "32px",
              minWidth: "94px",
              padding: "0 12px",
              backgroundColor: "#ffffff",
              color: "#555555",
              fontFamily: "Inter, sans-serif",
              fontSize: "10px",
              fontWeight: 400,
              lineHeight: 1.5,
              textTransform: "none",
              border: "1px solid #b3b3b3",
              borderRadius: "2px",

              "&:hover": {
                backgroundColor: "#fafafa",
                borderColor: "#999999",
              },
            }}
          >
            Learn More
          </Button>
        </div>

        {/* Image Placeholder */}
        <div
          className="
            mx-auto mt-[15px]
            grid min-h-[340px]
            w-full max-w-[740px]
            place-items-center
            bg-[#dedede]
            text-xs font-normal
            text-[#888888]
          "
        >
          IMAGE PLACEHOLDER
        </div>

      </main>
    </div>
  );
}
