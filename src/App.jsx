import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import Home from "./pages/Home_temp";
import EventList from "./komponen/EventList";
import EventDetail from "./pages/EventDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <MainLayout />
    </BrowserRouter>
  );
}

function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  // Sembunyikan navbar di halaman login dan register
  const hideNavbar = ["/", "/login", "/register"].includes(location.pathname);

  // Fungsi logout
  const handleLogout = () => {
    // Contoh: hapus data login (kalau pakai localStorage/sessionStorage)
    localStorage.removeItem("isLoggedIn");
    // Arahkan kembali ke halaman login
    navigate("/login");
  };

  return (
    <>
      {!hideNavbar && (
        <nav
          style={{
            backgroundColor: "#1e3a8a",
            padding: "14px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2 style={{ color: "white", margin: 0 }}>🎓 Event Kampus</h2>
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: "#ef4444",
              color: "white",
              border: "none",
              padding: "8px 16px",
              borderRadius: "8px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </nav>
      )}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/events" element={<EventList />} />
        <Route path="/event/:id" element={<EventDetail />} />
        {/* Fallback */}
        <Route path="*" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
