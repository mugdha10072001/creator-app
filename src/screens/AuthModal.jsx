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

const checker = {
  backgroundImage:
    "conic-gradient(#e9e9e9 25%, #fff 0 50%, #e9e9e9 0 75%, #fff 0)",
  backgroundSize: "12px 12px",
};

const Head = () => (
  <>
    <div className="mx-auto size-13 rounded-full" style={checker} />
    <h2 className="mt-7 text-base font-semibold text-slate-800">
      Welcome to Creators.app
    </h2>
    <p className="mt-1.5 text-xs text-neutral-500">
      Please sign in or sign up below.
    </p>
  </>
);

const Title = ({ t, s }) => (
  <div className="mb-3 mt-3 text-left">
    <h3 className="text-sm font-semibold text-slate-800">{t}</h3>
    <p className="mt-1 text-xs text-neutral-500">{s}</p>
  </div>
);

const LabelRow = ({ label, toggle, icon, onToggle }) => (
  <div className="mb-5 mt-8 flex items-center justify-between">
    <b className="text-xs font-semibold text-neutral-700">{label}</b>
    <button
      onClick={onToggle}
      className="flex items-center gap-1.5 text-xs font-medium text-neutral-600"
    >
      {icon}
      {toggle}
    </button>
  </div>
);

const Primary = (p) => (
  <Button
    fullWidth
    variant="contained"
    className="mt-4 h-9 rounded-lg text-sm disabled:bg-neutral-200 disabled:text-neutral-400"
    {...p}
  />
);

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
  const [step, setStep] = useState("email"); // email|phone|otp|login|create|reset|inbox
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pw, setPw] = useState("");
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [err, setErr] = useState("");
  const refs = useRef([]);

  const go = (s) => {
    setErr("");
    setPw("");
    setStep(s);
  };
  const continueEmail = () =>
    isEmail(email)
      ? go(accountExists(email) ? "login" : "create")
      : setErr("Enter a valid email address.");
  const sendCode = () =>
    isPhone(phone) ? go("otp") : setErr("Enter a 10-digit mobile number.");
  const setDigit = (i, v) => {
    if (!/^\d?$/.test(v)) return;
    const n = [...otp];
    n[i] = v;
    setOtp(n);
    if (v && i < 5) refs.current[i + 1]?.focus();
  };
  const weak =
    pw && !isStrongPassword(pw)
      ? "Use 8+ characters with letters, numbers and symbols."
      : "";

  return (
    <Modal open={open} onClose={onClose}>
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
            onKeyDown={(e) => e.key === "Enter" && continueEmail()}
          />

          <Primary
            className="mt-3"
            disabled={!email.trim()}
            onClick={continueEmail}
            sx={{
              backgroundColor: email.trim() ? "#18171D" : "#cccccc",
              "&:hover": {
                backgroundColor: email.trim() ? "#18171D" : "#cccccc",
              },
            }}
          >
            Continue with Email
          </Primary>
          <div className="-mx-9 mt-6 h-px bg-neutral-100" />
          <div className="mt-6 flex flex-col gap-2.5 rounded-[20px] border-[#E2E0E6]">
            <Social icon={<GoogleG />}>Sign in with Google</Social>
            <Social icon={<Apple sx={{ fontSize: 18 }} />}>
              Sign in with Apple
            </Social>
          </div>
        </>
      )}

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
            onChange={(e) => setPhone(e.target.value.replace(/[^\d ]/g, ""))}
          />
          <Primary
            disabled={!phone}
            onClick={sendCode}
            sx={{
              backgroundColor: phone.trim() ? "#18171D" : "#cccccc",
              "&:hover": {
                backgroundColor: phone.trim() ? "#18171D" : "#cccccc",
              },
            }}
          >
            Send Code
          </Primary>
        </>
      )}

      {step === "otp" && (
        <>
          <BackBtn onClick={() => go("phone")} />
          <Title
            t="Enter verification code"
            s={`We sent a 6-digit code to +91 ${phone}`}
          />
          <div className="my-4 flex justify-center gap-2">
            {otp.map((d, i) => (
              <input
                key={i}
                value={d}
                maxLength={1}
                inputMode="numeric"
                ref={(el) => (refs.current[i] = el)}
                onChange={(e) => setDigit(i, e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Backspace" &&
                  !d &&
                  i > 0 &&
                  refs.current[i - 1]?.focus()
                }
                className="size-10 rounded-lg border border-neutral-200 text-center text-base outline-none focus:border-neutral-900"
              />
            ))}
          </div>
          <p className="text-xs text-neutral-400">
            Didn't get a code?{" "}
            <button className="font-semibold text-neutral-900">
              Resend code
            </button>
          </p>
          <Primary
            disabled={otp.some((d) => !d)}
            onClick={() => onDone("profile")}
            sx={{
              backgroundColor: otp.every((d) => d) ? "#18171D" : "#cccccc",
              "&:hover": {
                backgroundColor: otp.every((d) => d) ? "#18171D" : "#cccccc",
              },
            }}
          >
            Verify
          </Primary>
        </>
      )}

      {step === "login" && (
        <>
          <BackBtn onClick={() => go("email")} />
          <EmailChip value={email} onEdit={() => go("email")} />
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
            <button className="text-xs font-bold" onClick={() => go("reset")}>
              Forgot password?
            </button>
          </div>
          <Primary
            sx={{
              backgroundColor: pw ? "#18171D" : "#cccccc",
              "&:hover": {
                backgroundColor: pw ? "#18171D" : "#cccccc",
              },
            }}
            disabled={!pw}
            onClick={() => onDone("profile")}
          >
            Log in
          </Primary>
        </>
      )}

      {step === "create" && (
        <>
          <BackBtn onClick={() => go("email")} />
          <EmailChip value={email} onEdit={() => go("email")} />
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

      {/* Forgot password 1: Reset Password (Request) */}
      {step === "reset" && (
        <>
          <BackBtn onClick={() => go("login")} />
          <EmailChip value={email} onEdit={() => go("email")} />
          <Title
            t="Reset your password"
            s="We'll send a reset link to the email above."
          />
          <Primary
            sx={{
              backgroundColor: email.trim() ? "#18171D" : "#cccccc",
              "&:hover": {
                backgroundColor: email.trim() ? "#18171D" : "#cccccc",
              },
            }}
            onClick={() => go("inbox")}
          >
            Send Reset Link
          </Primary>
        </>
      )}

      {/* Forgot password 2: Check Your Inbox */}
      {step === "inbox" && (
        <>
          <BackBtn onClick={() => go("reset")} />
          <EmailChip value={email} onEdit={() => go("email")} />
          <Title
            t="Check your inbox"
            s={`We've sent a password reset link to ${email}.`}
          />
          <Primary
            sx={{
              backgroundColor: email.trim() ? "#18171D" : "#cccccc",
              "&:hover": {
                backgroundColor: email.trim() ? "#18171D" : "#cccccc",
              },
            }}
            onClick={() => go("login")}
          >
            Back to Log In
          </Primary>
          <p className="mt-3 text-left text-xs text-neutral-500">
            Didn't get it?{" "}
            <button className="underline" onClick={() => go("reset")}>
              Resend link
            </button>
          </p>
        </>
      )}
    </Modal>
  );
}
