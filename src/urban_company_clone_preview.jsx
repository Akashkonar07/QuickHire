import React, { useState, useEffect } from "react";

// Single-file SPA visual demo for Urban Company clone
// - User Dashboard (Our Popular Services)
// - Partner Dashboard (Bookings & actions)
// - Login / Logout simulation
// Tailwind CSS classes used for styling (add Tailwind to your project or use CDN for quick demo)

export default function UrbanCompanySPA() {
  const initialServices = [
    { id: 1, emoji: "🧹", title: "Cleaning", subtitle: "Home & Office Cleaning", rating: 4.8, price: 199, duration: "2-3 hrs" },
    { id: 2, emoji: "🔧", title: "Plumbing", subtitle: "Pipe & Fixture Repair", rating: 4.7, price: 149, duration: "1-2 hrs" },
    { id: 3, emoji: "⚡", title: "Electrical", subtitle: "Wiring & Repairs", rating: 4.9, price: 299, duration: "1-3 hrs" },
    { id: 4, emoji: "🎨", title: "Painting", subtitle: "Interior & Exterior", rating: 4.6, price: 399, duration: "4-6 hrs" },
    { id: 5, emoji: "❄️", title: "AC Service", subtitle: "Installation & Repair", rating: 4.8, price: 349, duration: "1-2 hrs" },
    { id: 6, emoji: "🔨", title: "Carpentry", subtitle: "Furniture & Fixtures", rating: 4.7, price: 249, duration: "2-4 hrs" },
  ];

  const [page, setPage] = useState("user-dashboard"); // user-dashboard | partner-dashboard | bookings | login
  const [loggedIn, setLoggedIn] = useState(true);
  const [role, setRole] = useState("user"); // 'user' or 'partner'
  const [services] = useState(initialServices);
  const [bookings, setBookings] = useState([
    { id: 101, customer: "Ravi Kumar", serviceId: 1, serviceName: "Cleaning", date: "2025-10-18", time: "10:00 AM", status: "Pending" },
    { id: 102, customer: "Priya Sharma", serviceId: 2, serviceName: "Plumbing", date: "2025-10-18", time: "12:30 PM", status: "Accepted" },
    { id: 103, customer: "Amit Verma", serviceId: 3, serviceName: "Electrical", date: "2025-10-19", time: "3:00 PM", status: "Completed" },
  ]);

  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(null), 3500);
      return () => clearTimeout(t);
    }
  }, [toast]);

  const showToast = (msg) => setToast(msg);

  // simulate booking creation by user
  const handleBookService = (service) => {
    const newBooking = {
      id: Math.floor(1000 + Math.random() * 9000),
      customer: "Test User",
      serviceId: service.id,
      serviceName: service.title,
      date: new Date().toISOString().slice(0, 10),
      time: "10:00 AM",
      status: "Pending",
    };
    setBookings((b) => [newBooking, ...b]);
    showToast(`Booked ${service.title} — booking #${newBooking.id}`);
    // switch to partner bookings view to simulate partner seeing it
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setPage("login");
    showToast("Logged out successfully");
  };

  const handleLogin = (asRole = "user") => {
    setRole(asRole);
    setLoggedIn(true);
    setPage(asRole === "user" ? "user-dashboard" : "partner-dashboard");
    showToast(`Logged in as ${asRole}`);
  };

  const updateBookingStatus = (id, newStatus) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b)));
    showToast(`Booking #${id} updated to ${newStatus}`);
  };

  // Shared header used for both dashboards
  function Header() {
    return (
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-bold text-blue-600">QuickHire</div>
            <div className="text-sm text-gray-500">{role === "user" ? "Find trusted services" : "Partner Dashboard"}</div>
          </div>

          <nav className="flex items-center gap-4 text-sm text-gray-700">
            <button
              onClick={() => {
                if (!loggedIn) return setPage("login");
                setPage(role === "user" ? "user-dashboard" : "partner-dashboard");
              }}
              className={`hover:text-blue-600 ${page.includes("dashboard") ? "text-blue-600 font-semibold" : ""}`}
            >
              Dashboard
            </button>

            <button
              onClick={() => setPage(role === "user" ? "user-bookings" : "bookings")}
              className={`hover:text-blue-600 ${page.includes("booking") ? "text-blue-600 font-semibold" : ""}`}
            >
              My Bookings
            </button>

            <div className="ml-4">
              <select
                value={role}
                onChange={(e) => {
                  setRole(e.target.value);
                  setPage(e.target.value === "user" ? "user-dashboard" : "partner-dashboard");
                }}
                className="border rounded px-2 py-1 text-sm"
              >
                <option value="user">User View</option>
                <option value="partner">Partner View</option>
              </select>
            </div>

            {loggedIn ? (
              <button onClick={handleLogout} className="ml-2 bg-blue-600 text-white px-4 py-2 rounded-md">
                Logout
              </button>
            ) : (
              <button onClick={() => handleLogin(role)} className="ml-2 bg-blue-600 text-white px-4 py-2 rounded-md">
                Login
              </button>
            )}
          </nav>
        </div>
      </header>
    );
  }

  // User dashboard - showing services
  function UserDashboard() {
    return (
      <main>
        <section className="bg-gradient-to-r from-blue-500 to-indigo-700 text-white py-16">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold">Welcome back, Test User!</h1>
            <p className="mt-4 text-lg md:text-xl opacity-90">Manage your bookings and discover new services</p>
          </div>
        </section>

        <main className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Our Popular Services</h2>
            <p className="mt-2 text-gray-500">Choose from our most booked services</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((s) => (
              <article key={s.id} className="bg-white rounded-xl shadow-sm border p-6 relative hover:shadow-md transition">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{s.emoji}</div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{s.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">{s.subtitle}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.973a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.387 2.46a1 1 0 00-.364 1.118l1.287 3.973c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.387 2.46c-.785.57-1.84-.197-1.54-1.118l1.287-3.973a1 1 0 00-.364-1.118L2.61 9.4c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.973z" />
                      </svg>
                      <span className="text-sm font-medium text-yellow-600">{s.rating}</span>
                    </div>

                    <div className="mt-4">
                      <div className="text-lg font-bold">₹{s.price}</div>
                      <div className="text-xs text-gray-400">{s.duration}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <div className="text-sm text-gray-500">More details • <span className="font-medium text-gray-700">Starts at ₹{s.price}</span></div>
                  <button onClick={() => handleBookService(s)} className="bg-blue-600 text-white px-3 py-2 rounded-md text-sm hover:bg-blue-700">Book</button>
                </div>
              </article>
            ))}
          </div>

        </main>
      </main>
    );
  }

  // Partner dashboard - summary + quick bookings
  function PartnerDashboard() {
    const total = bookings.length;
    const pending = bookings.filter((b) => b.status === "Pending").length;
    const completed = bookings.filter((b) => b.status === "Completed").length;

    return (
      <main className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Partner Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow p-6 text-center border">
            <h2 className="text-2xl font-bold text-blue-600">{total}</h2>
            <p className="text-gray-600">Total Bookings</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6 text-center border">
            <h2 className="text-2xl font-bold text-yellow-500">{pending}</h2>
            <p className="text-gray-600">Pending</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6 text-center border">
            <h2 className="text-2xl font-bold text-green-600">{completed}</h2>
            <p className="text-gray-600">Completed</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Recent Bookings</h2>
          <ul className="divide-y">
            {bookings.slice(0, 5).map((b) => (
              <li key={b.id} className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">{b.customer}</p>
                  <p className="text-sm text-gray-500">{b.serviceName} • {b.date} • {b.time}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs ${b.status === "Completed" ? "bg-green-100 text-green-700" : b.status === "Accepted" ? "bg-yellow-100 text-yellow-700" : "bg-gray-100 text-gray-600"}`}>{b.status}</span>
                  {b.status !== "Completed" && (
                    <div>
                      <button onClick={() => updateBookingStatus(b.id, "Accepted")} className="bg-blue-600 text-white px-3 py-1 rounded-md text-xs mr-2">Accept</button>
                      <button onClick={() => updateBookingStatus(b.id, "Completed")} className="bg-green-600 text-white px-3 py-1 rounded-md text-xs">Complete</button>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
    );
  }

  // Full bookings table (partner view)
  function BookingsPage() {
    return (
      <main className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">All Bookings</h1>

        <div className="overflow-x-auto bg-white shadow rounded-xl border">
          <table className="min-w-full text-sm text-gray-700">
            <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Customer</th>
                <th className="px-6 py-3 text-left">Service</th>
                <th className="px-6 py-3 text-left">Date</th>
                <th className="px-6 py-3 text-left">Time</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-3">#{b.id}</td>
                  <td className="px-6 py-3">{b.customer}</td>
                  <td className="px-6 py-3">{b.serviceName}</td>
                  <td className="px-6 py-3">{b.date}</td>
                  <td className="px-6 py-3">{b.time}</td>
                  <td className="px-6 py-3">
                    <span className={`px-3 py-1 rounded-full text-xs ${b.status === "Completed" ? "bg-green-100 text-green-700" : b.status === "Accepted" ? "bg-yellow-100 text-yellow-700" : "bg-gray-100 text-gray-600"}`}>{b.status}</span>
                  </td>
                  <td className="px-6 py-3 text-center">
                    {b.status !== "Completed" && (
                      <>
                        <button onClick={() => updateBookingStatus(b.id, "Accepted")} className="bg-blue-600 text-white px-3 py-1 rounded-md text-xs mr-2">Accept</button>
                        <button onClick={() => updateBookingStatus(b.id, "Completed")} className="bg-green-600 text-white px-3 py-1 rounded-md text-xs">Complete</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    );
  }

  // Login screen
  function LoginPage() {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-10 rounded-xl shadow-lg text-center w-96">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Welcome to QuickHire</h2>
          <p className="text-gray-600 mb-6">Choose how you want to continue.</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => handleLogin("user")} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Login as User</button>
            <button onClick={() => handleLogin("partner")} className="bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-gray-900">Login as Partner</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Toast */}
      {toast && (
        <div className="fixed right-6 top-6 bg-white shadow rounded p-3 border text-sm z-50">
          {toast}
        </div>
      )}

      {/* Pages */}
      {!loggedIn && <LoginPage />}

      {loggedIn && role === "user" && page === "user-dashboard" && <UserDashboard />}

      {loggedIn && role === "user" && page === "user-bookings" && (
        <main className="max-w-6xl mx-auto px-6 py-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">My Bookings</h1>
          <div className="bg-white p-6 rounded-xl shadow">
            <ul className="divide-y">
              {bookings.filter(b => b.customer === "Test User").length === 0 && <li className="py-6 text-center text-gray-500">No bookings yet. Book a service from the dashboard.</li>}
              {bookings.filter(b => b.customer === "Test User").map(b => (
                <li key={b.id} className="py-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium">{b.serviceName}</p>
                    <p className="text-sm text-gray-500">{b.date} • {b.time}</p>
                  </div>
                  <div className="text-sm text-gray-600">{b.status}</div>
                </li>
              ))}
            </ul>
          </div>
        </main>
      )}

      {loggedIn && role === "partner" && page === "partner-dashboard" && <PartnerDashboard />}

      {loggedIn && role === "partner" && page === "bookings" && <BookingsPage />}

    </div>
  );
}
