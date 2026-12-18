import { Dialog } from "@mui/material";

export default function Modal({ open, onClose, width = 400, pad = "p-9", children }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      slotProps={{
        backdrop: { sx: { backdropFilter: "blur(5px)", bgcolor: "rgba(255,255,255,.35)" } },
        paper: {
          sx: {
            width,
            maxWidth: "92vw",
            m: 2,
            borderRadius: "24px",
            boxShadow: "0 4px 24px rgba(0,0,0,.06)",
            border: "1px solid #E2E0E6",
            overflow: "visible",
          },
        },
      }}
    >
      <div className={`relative ${pad} text-center`}>{children}</div>
    </Dialog>
  );
}