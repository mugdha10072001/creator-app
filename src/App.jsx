import { useState } from "react";
import Landing from "./components/Landing.jsx";
import AuthModal from "./screens/AuthModal.jsx";
import Profile from "./screens/Profile.jsx";
import Website from "./screens/Website.jsx";
import Dashboard from "./screens/Dashboard.jsx";

export default function App() {
  const [page, setPage] = useState("landing"); // landing | profile | website | dashboard
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState({
    photo: null,
    first: "",
    last: "",
    username: "",
  });

  if (page === "profile")
    return (
      <Profile
        user={user}
        setUser={setUser}
        onDone={() => setPage("website")}
      />
    );
  if (page === "website")
    return <Website user={user} onBack={() => setPage("dashboard")} />;
  if (page === "dashboard") return <Dashboard user={user} />;

  return (
    <>
      <Landing
        onSignIn={() => setAuthOpen(true)}
        onJoin={() => setAuthOpen(true)}
      />
      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onDone={(next) => {
          setAuthOpen(false);
          setPage(next);
        }}
      />
    </>
  );
}