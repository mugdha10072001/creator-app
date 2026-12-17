import { useState } from "react";
import { IconButton } from "@mui/material";
import Visibility from "@mui/icons-material/VisibilityOutlined";
import VisibilityOff from "@mui/icons-material/VisibilityOffOutlined";
import ArrowBack from "@mui/icons-material/ArrowBack";
import WarningAmber from "@mui/icons-material/WarningAmber";

// Red message with warning icon, as in the Figma error frames
export const ErrorMsg = ({ children, className = "" }) => (
  <p className={`mt-1.5 flex items-center gap-1 text-xs text-red-600 ${className}`}>
    <WarningAmber sx={{ fontSize: 13 }} />
    {children}
  </p>
);

export function Field({ password, hint, error, className = "", ...props }) {
  const [show, setShow] = useState(false);
  return (
    <div className={`text-left ${className}`}>
      <div className="relative">
        <input
          {...props}
          type={password && !show ? "password" : "text"}
          className={`block h-9.5 w-full rounded-lg border bg-white px-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-500 ${
            password ? "pr-10" : ""
          } ${
            error
              ? "border-red-500"
              : "border-[#E2E0E6] focus:border-neutral-900"
          }`}
        />
        {password && (
          <IconButton
            size="small"
            aria-label="Toggle password"
            onClick={() => setShow(!show)}
            className="!absolute !right-1.5 !top-1/2 !-translate-y-1/2"
          >
            {show ? (
              <VisibilityOff fontSize="small" />
            ) : (
              <Visibility fontSize="small" />
            )}
          </IconButton>
        )}
      </div>
      {error ? (
        <ErrorMsg>{error}</ErrorMsg>
      ) : (
        hint && <p className="mt-1.5 text-xs text-neutral-400">{hint}</p>
      )}
    </div>
  );
}

export const BackBtn = ({ onClick }) => (
  <IconButton
    size="small"
    aria-label="Back"
    onClick={onClick}
    className="!absolute !left-3 !top-3"
  >
    <ArrowBack fontSize="small" />
  </IconButton>
);

export const EmailChip = ({ value, onEdit }) => (
  <div className="mb-2 mt-4 flex items-center justify-between rounded-md bg-stone-100 px-3 py-2 text-xs">
    <span>{value}</span>
    <button className="font-bold" onClick={onEdit}>
      Edit
    </button>
  </div>
);