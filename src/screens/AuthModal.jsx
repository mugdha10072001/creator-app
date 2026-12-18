
import { useState, useRef } from "react";
import { Button } from "@mui/material";
import PhoneIphone from "@mui/icons-material/PhoneIphone";
import MailOutline from "@mui/icons-material/MailOutlined";
import Apple from "@mui/icons-material/Apple";

import Modal from "../components/Modal.jsx";
import { Field, BackBtn, EmailChip } from "../components/Field.jsx";

import {
  isEmail,
  isPhone,
  isStrongPassword,
  accountExists,
} from "../utils/validate.js";

// Google Icon
const GoogleG = () => (
  <svg viewBox="0 0 48 48" width="16" height="16" aria-hidden="true">
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
    />
    <path
      fill="#FBBC05"
      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
    />
  </svg>
);

// Logo Placeholder
const checker = {
  backgroundImage:
    "conic-gradient(#e9e9e9 25%, #fff 0 50%, #e9e9e9 0 75%, #fff 0)",
  backgroundSize: "12px 12px",
};

// Authentication Header
const Head = () => (
  <>
    <div
      className="mx-auto size-13 rounded-full"
      style={checker}
    />

    <h2 className="mt-7 text-base font-semibold text-slate-800">
      Welcome to Creators.app
    </h2>

    <p className="mt-1.5 text-xs text-neutral-500">
      Please sign in or sign up below.
    </p>
  </>
);

// Screen Title
const Title = ({ t, s }) => (
  <div className="mb-3 mt-3 text-left">
    <h3 className="text-sm font-semibold text-slate-800">
      {t}
    </h3>

    <p className="mt-1 text-xs text-neutral-500">
      {s}
    </p>
  </div>
);

// Input Label and Toggle
const LabelRow = ({ label, toggle, icon, onToggle }) => (
  <div className="mb-5 mt-8 flex items-center justify-between">
    <b className="text-xs font-semibold text-neutral-700">
      {label}
    </b>

    <button
      type="button"
      onClick={onToggle}
      className="flex items-center gap-1.5 text-xs font-medium text-neutral-600 hover:text-black"
    >
      {icon}
      {toggle}
    </button>
  </div>
);

// Primary Button
const Primary = (props) => (
  <Button
    fullWidth
    variant="contained"
    disableElevation
    disableRipple
    {...props}
    sx={{
      mt: 2,
      height: "36px",
      borderRadius: "6px",
      fontFamily: "Inter, sans-serif",
      fontSize: "12px",
      fontWeight: 500,
      textTransform: "none",
      ...props.sx,
    }}
  />
);

// Social Login Button
const Social = ({ icon, children, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="flex h-10 w-full items-center justify-center gap-2 rounded-[10px] border border-[#E2E0E6] bg-stone-50 text-sm font-semibold text-neutral-800 hover:bg-stone-100"
  >
    {icon}
    {children}
  </button>
);

export default function AuthModal({ open, onClose, onDone }) {
  const [step, setStep] = useState("email");

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pw, setPw] = useState("");

  const [otp, setOtp] = useState(Array(6).fill(""));
  const [err, setErr] = useState("");

  const refs = useRef([]);

  // Navigation
  const go = (s) => {
    setErr("");
    setPw("");
    setStep(s);
  };

  // Email Validation
  const continueEmail = () => {
    if (isEmail(email)) {
      go(accountExists(email) ? "login" : "create");
    } else {
      setErr("Enter a valid email address.");
    }
  };

  // Send OTP
  const sendCode = () => {
    if (isPhone(phone)) {
      setOtp(Array(6).fill(""));
      go("otp");
    } else {
      setErr("Enter a 10-digit mobile number.");
    }
  };

  // Update Individual OTP Digit
  const setDigit = (index, value) => {
    const digit = value.replace(/\D/g, "").slice(-1);

    const updatedOtp = [...otp];
    updatedOtp[index] = digit;

    setOtp(updatedOtp);

    // Automatically focus next input
    if (digit && index < 5) {
      refs.current[index + 1]?.focus();
    }
  };

  // Paste Complete OTP
  const handleOtpPaste = (e) => {
    e.preventDefault();

    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pasted) return;

    const updatedOtp = Array(6).fill("");

    pasted.split("").forEach((digit, index) => {
      updatedOtp[index] = digit;
    });

    setOtp(updatedOtp);

    refs.current[Math.min(pasted.length, 5)]?.focus();
  };

  // OTP Keyboard Navigation
  const handleOtpKeyDown = (e, index) => {
    if (
      e.key === "Backspace" &&
      !otp[index] &&
      index > 0
    ) {
      refs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowLeft" && index > 0) {
      refs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < 5) {
      refs.current[index + 1]?.focus();
    }
  };

  // Verify OTP
  const verifyOtp = () => {
    if (otp.every((digit) => digit !== "")) {
      onDone("profile");
    }
  };

  // Password Validation
  const weak =
    pw && !isStrongPassword(pw)
      ? "Use 8+ characters with letters, numbers and symbols."
      : "";

  // OTP Completion
  const isOtpComplete = otp.every((digit) => digit !== "");

  return (
    <Modal open={open} onClose={onClose}>

      {/* EMAIL SIGN IN */}
      {step === "email" && (
        <>
          <Head />

          <LabelRow
            label="Email"
            toggle="Use Mobile Number"
            icon={<PhoneIphone sx={{ fontSize: 14 }} />}
            onToggle={() => go("phone")}
          />

          <Field
            className="mb-3"
            placeholder="you@email.com"
            value={email}
            error={err}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && continueEmail()
            }
          />

          <Primary
            disabled={!email.trim()}
            onClick={continueEmail}
            sx={{
              backgroundColor: email.trim()
                ? "#18171D"
                : "#cccccc",

              "&:hover": {
                backgroundColor: email.trim()
                  ? "#18171D"
                  : "#cccccc",
              },

              "&.Mui-disabled": {
                backgroundColor: "#cccccc",
                color: "#999999",
              },
            }}
          >
            Continue with Email
          </Primary>

          <div className="-mx-9 mt-6 h-px bg-neutral-100" />

          <div className="mt-6 flex flex-col gap-2.5 rounded-[20px] border-[#E2E0E6]">
            <Social icon={<GoogleG />}>
              Sign in with Google
            </Social>

            <Social icon={<Apple sx={{ fontSize: 18 }} />}>
              Sign in with Apple
            </Social>
          </div>
        </>
      )}

      {/* PHONE NUMBER SIGN IN */}
      {step === "phone" && (
        <>
          <Head />

          <LabelRow
            label="Mobile number"
            toggle="Use Email"
            icon={<MailOutline sx={{ fontSize: 14 }} />}
            onToggle={() => go("email")}
          />

          <Field
            placeholder="+91 00000 00000"
            value={phone}
            error={err}
            onChange={(e) =>
              setPhone(e.target.value.replace(/[^\d ]/g, ""))
            }
            onKeyDown={(e) =>
              e.key === "Enter" && sendCode()
            }
          />

          <Primary
            disabled={!phone.trim()}
            onClick={sendCode}
            sx={{
              backgroundColor: phone.trim()
                ? "#18171D"
                : "#cccccc",

              "&:hover": {
                backgroundColor: phone.trim()
                  ? "#18171D"
                  : "#cccccc",
              },

              "&.Mui-disabled": {
                backgroundColor: "#cccccc",
                color: "#999999",
              },
            }}
          >
            Send Code
          </Primary>
        </>
      )}

      {/* OTP VERIFICATION */}
      {step === "otp" && (
        <div className="w-full">

          {/* Back Button */}
          <BackBtn onClick={() => go("phone")} />

          {/* OTP Heading */}
          <Title
            t="Enter verification code"
            s={`We sent a 6-digit code to +91 ${phone}`}
          />

          {/* Six OTP Boxes */}
          <div className="my-6 flex items-center justify-center gap-2 sm:gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  refs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={
                  index === 0 ? "one-time-code" : "off"
                }
                pattern="[0-9]*"
                maxLength={1}
                value={digit}
                onChange={(e) =>
                  setDigit(index, e.target.value)
                }
                onPaste={handleOtpPaste}
                onKeyDown={(e) =>
                  handleOtpKeyDown(e, index)
                }
                aria-label={`OTP digit ${index + 1}`}
                className={`
                  h-10 w-10
                  sm:h-11 sm:w-11
                  rounded-lg
                  border
                  text-center
                  text-base
                  font-semibold
                  text-[#18171D]
                  outline-none
                  transition-all
                  duration-200
                  ${
                    digit
                      ? "border-[#18171D] bg-white"
                      : "border-[#E5E5E5] bg-white"
                  }
                  focus:border-[#18171D]
                  focus:ring-2
                  focus:ring-[#18171D]/10
                `}
              />
            ))}
          </div>

          {/* Resend Code */}
          <p className="text-center text-xs text-neutral-400">
            Didn't get a code?{" "}
            <button
              type="button"
              onClick={() => {
                setOtp(Array(6).fill(""));
                refs.current[0]?.focus();
              }}
              className="font-semibold text-neutral-900 hover:underline"
            >
              Resend code
            </button>
          </p>

          {/* Verify Button */}
          <Button
            fullWidth
            variant="contained"
            disableElevation
            disableRipple
            disabled={!isOtpComplete}
            onClick={verifyOtp}
            sx={{
              mt: 2,
              height: "36px",
              borderRadius: "6px",
              fontFamily: "Inter, sans-serif",
              fontSize: "12px",
              fontWeight: 500,
              textTransform: "none",

              backgroundColor: isOtpComplete
                ? "#18171D"
                : "#E5E5E5",

              color: isOtpComplete
                ? "#FFFFFF"
                : "#A3A3A3",

              "&:hover": {
                backgroundColor: isOtpComplete
                  ? "#333333"
                  : "#E5E5E5",
              },

              "&.Mui-disabled": {
                backgroundColor: "#E5E5E5",
                color: "#A3A3A3",
              },
            }}
          >
            Verify
          </Button>
        </div>
      )}

      {/* EXISTING USER LOGIN */}
      {step === "login" && (
        <>
          <BackBtn onClick={() => go("email")} />

          <EmailChip
            value={email}
            onEdit={() => go("email")}
          />

          <Title
            t="Enter your password"
            s="Welcome back! Enter your password to continue."
          />

          <Field
            password
            placeholder="Enter your password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
          />

          <div className="mt-2 text-right">
            <button
              type="button"
              className="text-xs font-bold"
              onClick={() => go("reset")}
            >
              Forgot password?
            </button>
          </div>

          <Primary
            disabled={!pw}
            onClick={() => onDone("profile")}
            sx={{
              backgroundColor: pw ? "#18171D" : "#cccccc",

              "&:hover": {
                backgroundColor: pw ? "#18171D" : "#cccccc",
              },
            }}
          >
            Log in
          </Primary>
        </>
      )}

      {/* CREATE ACCOUNT */}
      {step === "create" && (
        <>
          <BackBtn onClick={() => go("email")} />

          <EmailChip
            value={email}
            onEdit={() => go("email")}
          />

          <Title
            t="Create a password"
            s="You're creating a new Creators.app account."
          />

          <Field
            password
            placeholder="Create a password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            hint="Use 8+ characters with a mix of letters, numbers & symbols."
            error={weak}
          />

          <Primary
            disabled={!isStrongPassword(pw)}
            onClick={() => onDone("profile")}
          >
            Create Account
          </Primary>
        </>
      )}

      {/* RESET PASSWORD */}
      {step === "reset" && (
        <>
          <BackBtn onClick={() => go("login")} />

          <EmailChip
            value={email}
            onEdit={() => go("email")}
          />

          <Title
            t="Reset your password"
            s="We'll send a reset link to the email above."
          />

          <Primary
            onClick={() => go("inbox")}
            sx={{
              backgroundColor: email.trim()
                ? "#18171D"
                : "#cccccc",

              "&:hover": {
                backgroundColor: email.trim()
                  ? "#18171D"
                  : "#cccccc",
              },
            }}
          >
            Send Reset Link
          </Primary>
        </>
      )}

      {/* CHECK YOUR INBOX */}
      {step === "inbox" && (
        <>
          <BackBtn onClick={() => go("reset")} />

          <EmailChip
            value={email}
            onEdit={() => go("email")}
          />

          <Title
            t="Check your inbox"
            s={`We've sent a password reset link to ${email}.`}
          />

          <Primary
            onClick={() => go("login")}
            sx={{
              backgroundColor: "#18171D",

              "&:hover": {
                backgroundColor: "#333333",
              },
            }}
          >
            Back to Log In
          </Primary>

          <p className="mt-3 text-left text-xs text-neutral-500">
            Didn't get it?{" "}
            <button
              type="button"
              className="underline"
              onClick={() => go("reset")}
            >
              Resend link
            </button>
          </p>
        </>
      )}

    </Modal>
  );
}
