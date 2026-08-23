import { useEffect, useMemo, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

const CAR_IMAGES = [
  "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
];

function getCarImage(id) {
  return CAR_IMAGES[
    Number(id || 0) % CAR_IMAGES.length
  ];
}

function App() {
  // ============================================================
  // USER
  // ============================================================

  const [currentUser, setCurrentUser] = useState(null);

  // ============================================================
  // AUTH
  // ============================================================

  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [loginMessage, setLoginMessage] = useState("");
  const [registerMessage, setRegisterMessage] = useState("");

  // ============================================================
  // VEHICLES
  // ============================================================

  const [vehicles, setVehicles] = useState([]);
  const [vehicleLoading, setVehicleLoading] = useState(true);
  const [vehicleError, setVehicleError] = useState("");

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [selectedVehicle, setSelectedVehicle] = useState(null);

  // ============================================================
  // PURCHASES
  // ============================================================

  const [showPurchases, setShowPurchases] = useState(false);
  const [purchases, setPurchases] = useState([]);
  const [purchaseLoading, setPurchaseLoading] = useState(false);

  // ============================================================
  // ADMIN
  // ============================================================

  const [showAdminDashboard, setShowAdminDashboard] =
    useState(false);

  const [adminPurchases, setAdminPurchases] = useState([]);
  const [adminPurchaseLoading, setAdminPurchaseLoading] =
    useState(false);

  const [showAddVehicle, setShowAddVehicle] =
    useState(false);

  const [showEditVehicle, setShowEditVehicle] =
    useState(false);

  const [adminMessage, setAdminMessage] = useState("");

  // Vehicle form
  const [vehicleMake, setVehicleMake] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [vehicleCategory, setVehicleCategory] =
    useState("");
  const [vehiclePrice, setVehiclePrice] = useState("");
  const [vehicleQuantity, setVehicleQuantity] =
    useState("");

  // Edit
  const [editingVehicle, setEditingVehicle] =
    useState(null);

  // Restock
  const [restockVehicleId, setRestockVehicleId] =
    useState(null);

  const [restockQuantity, setRestockQuantity] =
    useState("");

  // ============================================================
  // CURRENT USER
  // ============================================================

  const fetchCurrentUser = async () => {
    const token =
      localStorage.getItem("access_token");

    if (!token) {
      setCurrentUser(null);
      return null;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/auth/me`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        localStorage.removeItem("access_token");
        setCurrentUser(null);
        return null;
      }

      const data = await response.json();

      setCurrentUser(data);

      return data;
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  // ============================================================
  // REGISTER
  // ============================================================

  const handleRegister = async (e) => {
    e.preventDefault();

    setRegisterMessage("");

    try {
      const response = await fetch(
        `${API_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setRegisterMessage(
          "Account created successfully!"
        );

        setName("");
        setEmail("");
        setPassword("");

        setTimeout(() => {
          setShowRegister(false);
          setRegisterMessage("");
        }, 1200);
      } else {
        setRegisterMessage(
          data.detail || "Registration failed"
        );
      }
    } catch (error) {
      console.error(error);

      setRegisterMessage(
        "Unable to connect to backend."
      );
    }
  };

  // ============================================================
  // LOGIN
  // ============================================================

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoginMessage("");

    try {
      const formData = new URLSearchParams();

      formData.append("username", loginEmail);
      formData.append("password", loginPassword);

      const response = await fetch(
        `${API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/x-www-form-urlencoded",
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setLoginMessage(
          data.detail ||
            "Invalid email or password"
        );
        return;
      }

      localStorage.setItem(
        "access_token",
        data.access_token
      );

      setLoginMessage("Login successful!");

      setLoginEmail("");
      setLoginPassword("");

      await fetchCurrentUser();
      await fetchVehicles();

      setTimeout(() => {
        setShowLogin(false);
        setLoginMessage("");
      }, 700);
    } catch (error) {
      console.error(error);

      setLoginMessage(
        "Unable to connect to backend."
      );
    }
  };

  // ============================================================
  // GET VEHICLES
  // ============================================================

  const fetchVehicles = async () => {
    const token =
      localStorage.getItem("access_token");

    if (!token) {
      setVehicles([]);
      setVehicleLoading(false);
      return;
    }

    setVehicleLoading(true);
    setVehicleError("");

    try {
      const response = await fetch(
        `${API_URL}/api/vehicles`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setVehicleError(
          data.detail ||
            "Unable to load vehicles."
        );
        return;
      }

      setVehicles(data);
    } catch (error) {
      console.error(error);

      setVehicleError(
        "Unable to connect to backend."
      );
    } finally {
      setVehicleLoading(false);
    }
  };

  // ============================================================
  // MY PURCHASES
  // ============================================================

  const fetchPurchases = async () => {
    const token =
      localStorage.getItem("access_token");

    if (!token) {
      setShowLogin(true);
      return;
    }

    setPurchaseLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/purchases/my`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.detail ||
            "Unable to load purchases."
        );
        return;
      }

      setPurchases(data);
      setShowPurchases(true);
    } catch (error) {
      console.error(error);

      alert(
        "Unable to connect to backend."
      );
    } finally {
      setPurchaseLoading(false);
    }
  };

  // ============================================================
  // PURCHASE
  // ============================================================

  const handlePurchase = async (vehicleId) => {
    const token =
      localStorage.getItem("access_token");

    if (!token) {
      setShowLogin(true);
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/purchases/${vehicleId}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.detail ||
            "Unable to complete purchase."
        );
        return;
      }

      alert(
        `Purchase successful! 🎉\n\n${data.vehicle}\nPrice: ₹${Number(
          data.price
        ).toLocaleString()}`
      );

      setSelectedVehicle(null);

      await fetchVehicles();

      if (showPurchases) {
        await fetchPurchases();
      }

      if (showAdminDashboard) {
        await fetchAdminPurchases();
      }
    } catch (error) {
      console.error(error);

      alert(
        "Unable to connect to backend."
      );
    }
  };

  // ============================================================
  // ADMIN PURCHASES
  // ============================================================

  const fetchAdminPurchases = async () => {
    const token =
      localStorage.getItem("access_token");

    if (!token) return;

    setAdminPurchaseLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/purchases/all`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setAdminPurchases(data);
      } else {
        console.error(data.detail);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setAdminPurchaseLoading(false);
    }
  };

  // ============================================================
  // VEHICLE FORM
  // ============================================================

  const clearVehicleForm = () => {
    setVehicleMake("");
    setVehicleModel("");
    setVehicleCategory("");
    setVehiclePrice("");
    setVehicleQuantity("");
    setEditingVehicle(null);
  };

  // ============================================================
  // ADD VEHICLE
  // ============================================================

  const handleAddVehicle = async (e) => {
    e.preventDefault();

    const token =
      localStorage.getItem("access_token");

    try {
      const response = await fetch(
        `${API_URL}/api/vehicles`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            make: vehicleMake,
            model: vehicleModel,
            category: vehicleCategory,
            price: Number(vehiclePrice),
            quantity: Number(vehicleQuantity),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setAdminMessage(
          data.detail ||
            "Unable to add vehicle."
        );
        return;
      }

      setAdminMessage(
        "Vehicle added successfully!"
      );

      await fetchVehicles();

      clearVehicleForm();

      setTimeout(() => {
        setShowAddVehicle(false);
        setAdminMessage("");
      }, 900);
    } catch (error) {
      console.error(error);

      setAdminMessage(
        "Unable to connect to backend."
      );
    }
  };

  // ============================================================
  // EDIT VEHICLE
  // ============================================================

  const openEditVehicle = (vehicle) => {
    setEditingVehicle(vehicle);

    setVehicleMake(vehicle.make);
    setVehicleModel(vehicle.model);
    setVehicleCategory(vehicle.category);
    setVehiclePrice(vehicle.price);
    setVehicleQuantity(vehicle.quantity);

    setAdminMessage("");
    setShowEditVehicle(true);
  };

  const handleUpdateVehicle = async (e) => {
    e.preventDefault();

    if (!editingVehicle) return;

    const token =
      localStorage.getItem("access_token");

    try {
      const response = await fetch(
        `${API_URL}/api/vehicles/${editingVehicle.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            make: vehicleMake,
            model: vehicleModel,
            category: vehicleCategory,
            price: Number(vehiclePrice),
            quantity: Number(vehicleQuantity),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setAdminMessage(
          data.detail ||
            "Unable to update vehicle."
        );
        return;
      }

      setAdminMessage(
        "Vehicle updated successfully!"
      );

      await fetchVehicles();

      clearVehicleForm();

      setTimeout(() => {
        setShowEditVehicle(false);
        setAdminMessage("");
      }, 900);
    } catch (error) {
      console.error(error);

      setAdminMessage(
        "Unable to connect to backend."
      );
    }
  };

  // ============================================================
  // DELETE
  // ============================================================

  const handleDeleteVehicle = async (vehicleId) => {
    const confirmed = window.confirm(
      "Delete this vehicle?"
    );

    if (!confirmed) return;

    const token =
      localStorage.getItem("access_token");

    try {
      const response = await fetch(
        `${API_URL}/api/vehicles/${vehicleId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        let message =
          "Unable to delete vehicle.";

        try {
          const data =
            await response.json();

          message =
            data.detail || message;
        } catch {}

        alert(message);
        return;
      }

      alert(
        "Vehicle deleted successfully! 🗑️"
      );

      await fetchVehicles();
    } catch (error) {
      console.error(error);

      alert(
        "Unable to connect to backend."
      );
    }
  };

  // ============================================================
  // RESTOCK
  // ============================================================

  const handleRestockVehicle = async (vehicleId) => {
    if (
      !restockQuantity ||
      Number(restockQuantity) <= 0
    ) {
      alert("Enter a valid quantity.");
      return;
    }

    const token =
      localStorage.getItem("access_token");

    try {
      const response = await fetch(
        `${API_URL}/api/vehicles/${vehicleId}/restock`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            quantity:
              Number(restockQuantity),
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        alert(
          data.detail ||
            "Unable to restock."
        );
        return;
      }

      setRestockVehicleId(null);
      setRestockQuantity("");

      await fetchVehicles();

      alert(
        "Vehicle restocked successfully! 📦"
      );
    } catch (error) {
      console.error(error);

      alert(
        "Unable to connect to backend."
      );
    }
  };

  // ============================================================
  // LOGOUT
  // ============================================================

  const handleLogout = () => {
    localStorage.removeItem(
      "access_token"
    );

    setCurrentUser(null);
    setVehicles([]);
    setPurchases([]);
    setAdminPurchases([]);

    setShowPurchases(false);
    setShowAdminDashboard(false);
    setSelectedVehicle(null);

    alert("Logged out successfully.");
  };

  // ============================================================
  // INITIAL LOAD
  // ============================================================

  useEffect(() => {
    const loadData = async () => {
      const token =
        localStorage.getItem(
          "access_token"
        );

      if (token) {
        await fetchCurrentUser();
        await fetchVehicles();
      } else {
        setVehicleLoading(false);
      }
    };

    loadData();
  }, []);

  // ============================================================
  // FILTER
  // ============================================================

  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(
        vehicles.map(
          (vehicle) => vehicle.category
        )
      ),
    ];
  }, [vehicles]);

  const filteredVehicles = vehicles.filter(
    (vehicle) => {
      const text =
        `${vehicle.make} ${vehicle.model} ${vehicle.category}`
          .toLowerCase();

      const matchesSearch =
        text.includes(
          search.toLowerCase()
        );

      const matchesCategory =
        categoryFilter === "All" ||
        vehicle.category ===
          categoryFilter;

      return (
        matchesSearch &&
        matchesCategory
      );
    }
  );

  // ============================================================
  // STATISTICS
  // ============================================================

  const totalStock = vehicles.reduce(
    (total, vehicle) =>
      total +
      Number(vehicle.quantity),
    0
  );

  const totalValue = vehicles.reduce(
    (total, vehicle) =>
      total +
      Number(vehicle.price) *
        Number(vehicle.quantity),
    0
  );

  const totalRevenue =
    adminPurchases.reduce(
      (total, purchase) =>
        total +
        Number(purchase.price),
      0
    );

  // ============================================================
  // RETURN
  // ============================================================

  return (
    <div className="app">

      {/* ======================================================
          NAVBAR
      ====================================================== */}

      <header className="navbar">

        <div className="brand">
          <div className="brand-logo">
            🚗
          </div>

          <div>
            <div className="brand-name">
              AutoVault
            </div>

            <div className="brand-subtitle">
              Premium Dealership
            </div>
          </div>
        </div>

        <nav className="nav-links">

          <button
            onClick={() => {
              setShowAdminDashboard(false);
              setShowPurchases(false);
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
          >
            Home
          </button>

          {currentUser && (
            <button
              onClick={fetchPurchases}
            >
              My Purchases
            </button>
          )}

          {currentUser?.role ===
            "admin" && (
            <button
              onClick={() => {
                setShowAdminDashboard(
                  true
                );
                fetchAdminPurchases();
              }}
            >
              Dashboard
            </button>
          )}

          {!currentUser && (
            <>
              <button
                onClick={() => {
                  setShowLogin(true);
                  setLoginMessage("");
                }}
              >
                Login
              </button>

              <button
                className="nav-register"
                onClick={() => {
                  setShowRegister(true);
                  setRegisterMessage("");
                }}
              >
                Register
              </button>
            </>
          )}

          {currentUser && (
            <div className="user-area">
              <div className="user-avatar">
                {currentUser.name
                  ?.charAt(0)
                  .toUpperCase()}
              </div>

              <span>
                {currentUser.name}
              </span>

              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}

        </nav>
      </header>

      {/* ======================================================
          HERO
      ====================================================== */}

      <section className="hero">

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <span className="hero-label">
            PREMIUM VEHICLE COLLECTION
          </span>

          <h1>
            Find Your
            <br />
            Perfect Car
          </h1>

          <p>
            Discover quality vehicles,
            transparent pricing and a
            seamless buying experience.
          </p>

          <div className="hero-search">

            <span>🔍</span>

            <input
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search make, model or category..."
            />

            <button
              onClick={() =>
                document
                  .getElementById(
                    "vehicles"
                  )
                  ?.scrollIntoView({
                    behavior: "smooth",
                  })
              }
            >
              Search
            </button>

          </div>

        </div>

        <div className="hero-car">
          🚘
        </div>

      </section>

      {/* ======================================================
          MAIN INVENTORY
      ====================================================== */}

      <main
        id="vehicles"
        className="main-content"
      >

        <div className="section-heading">

          <div>
            <span className="section-label">
              OUR COLLECTION
            </span>

            <h2>
              Available Vehicles
            </h2>

            <p>
              Choose from our latest
              vehicles.
            </p>
          </div>

          <div className="vehicle-count">
            {filteredVehicles.length}
            <span> vehicles</span>
          </div>

        </div>

        {/* SEARCH / FILTER */}

        <div className="filter-bar">

          <div className="search-box">
            <span>🔍</span>

            <input
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search vehicles..."
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) =>
              setCategoryFilter(
                e.target.value
              )
            }
          >
            {categories.map(
              (category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>
              )
            )}
          </select>

        </div>

        {/* LOGIN MESSAGE */}

        {!currentUser &&
          !vehicleLoading && (
            <div className="login-banner">
              <div>
                <strong>
                  Welcome to AutoVault
                </strong>

                <p>
                  Login to browse our
                  available vehicles.
                </p>
              </div>

              <button
                onClick={() =>
                  setShowLogin(true)
                }
              >
                Login Now
              </button>
            </div>
          )}

        {/* LOADING */}

        {vehicleLoading && (
          <div className="empty-state">
            <div className="spinner"></div>

            <p>
              Loading vehicles...
            </p>
          </div>
        )}

        {/* ERROR */}

        {vehicleError &&
          !vehicleLoading && (
            <div className="error-box">
              {vehicleError}
            </div>
          )}

        {/* VEHICLE GRID */}

        {!vehicleLoading &&
          !vehicleError &&
          currentUser && (
            <>
              {filteredVehicles.length >
              0 ? (
                <div className="vehicle-grid">

                  {filteredVehicles.map(
                    (vehicle) => (
                      <article
                        className="vehicle-card"
                        key={vehicle.id}
                      >

                        <div className="vehicle-image">

                          <img
                            src={getCarImage(
                              vehicle.id
                            )}
                            alt={`${vehicle.make} ${vehicle.model}`}
                          />

                          <span
                            className={
                              vehicle.quantity >
                              0
                                ? "stock-badge"
                                : "stock-badge sold"
                            }
                          >
                            {vehicle.quantity >
                            0
                              ? "● In Stock"
                              : "● Sold Out"}
                          </span>

                        </div>

                        <div className="vehicle-info">

                          <span className="vehicle-category">
                            {
                              vehicle.category
                            }
                          </span>

                          <h3>
                            {vehicle.make}{" "}
                            {vehicle.model}
                          </h3>

                          <div className="vehicle-meta">

                            <div>
                              <span>
                                PRICE
                              </span>

                              <strong>
                                ₹
                                {Number(
                                  vehicle.price
                                ).toLocaleString()}
                              </strong>
                            </div>

                            <div className="stock">
                              <span>
                                STOCK
                              </span>

                              <strong>
                                {
                                  vehicle.quantity
                                }
                              </strong>
                            </div>

                          </div>

                          <button
                            className="primary-btn"
                            onClick={() =>
                              setSelectedVehicle(
                                vehicle
                              )
                            }
                            disabled={
                              vehicle.quantity <=
                              0
                            }
                          >
                            View Details
                          </button>

                        </div>

                      </article>
                    )
                  )}

                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">
                    🚘
                  </div>

                  <h3>
                    No vehicles found
                  </h3>

                  <p>
                    Try another search or
                    category.
                  </p>
                </div>
              )}
            </>
          )}

      </main>

      {/* ======================================================
          VEHICLE DETAILS MODAL
      ====================================================== */}

      {selectedVehicle && (
        <div
          className="modal-backdrop"
          onClick={() =>
            setSelectedVehicle(null)
          }
        >

          <div
            className="vehicle-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="modal-close"
              onClick={() =>
                setSelectedVehicle(null)
              }
            >
              ✕
            </button>

            <div className="modal-image">

              <img
                src={getCarImage(
                  selectedVehicle.id
                )}
                alt={`${selectedVehicle.make} ${selectedVehicle.model}`}
              />

            </div>

            <div className="modal-content">

              <span className="vehicle-category">
                {
                  selectedVehicle.category
                }
              </span>

              <h2>
                {selectedVehicle.make}{" "}
                {selectedVehicle.model}
              </h2>

              <div className="modal-price">
                ₹
                {Number(
                  selectedVehicle.price
                ).toLocaleString()}
              </div>

              <div className="spec-grid">

                <div>
                  <span>MAKE</span>
                  <strong>
                    {selectedVehicle.make}
                  </strong>
                </div>

                <div>
                  <span>MODEL</span>
                  <strong>
                    {selectedVehicle.model}
                  </strong>
                </div>

                <div>
                  <span>CATEGORY</span>
                  <strong>
                    {
                      selectedVehicle.category
                    }
                  </strong>
                </div>

                <div>
                  <span>AVAILABLE</span>
                  <strong>
                    {
                      selectedVehicle.quantity
                    }
                  </strong>
                </div>

              </div>

              <button
                className="primary-btn large"
                disabled={
                  selectedVehicle.quantity <=
                  0
                }
                onClick={() =>
                  handlePurchase(
                    selectedVehicle.id
                  )
                }
              >
                {selectedVehicle.quantity >
                0
                  ? "Purchase Now"
                  : "Out of Stock"}
              </button>

            </div>

          </div>

        </div>
      )}

      {/* ======================================================
          MY PURCHASES
      ====================================================== */}

      {showPurchases && (
        <div className="fullscreen-panel">

          <div className="panel-container">

            <div className="panel-header">

              <div>
                <span className="section-label">
                  CUSTOMER AREA
                </span>

                <h2>
                  My Purchases
                </h2>

                <p>
                  Your vehicle purchase
                  history.
                </p>
              </div>

              <button
                className="outline-btn"
                onClick={() =>
                  setShowPurchases(false)
                }
              >
                Close
              </button>

            </div>

            {purchaseLoading ? (
              <div className="empty-state">
                Loading purchases...
              </div>
            ) : purchases.length ===
              0 ? (
              <div className="empty-state">
                <div className="empty-icon">
                  🚗
                </div>

                <h3>
                  No purchases yet
                </h3>

                <p>
                  Your purchased vehicles
                  will appear here.
                </p>
              </div>
            ) : (
              <div className="purchase-grid">

                {purchases.map(
                  (purchase) => (
                    <div
                      className="purchase-card"
                      key={purchase.id}
                    >

                      <img
                        src={getCarImage(
                          purchase.vehicle_id
                        )}
                        alt=""
                      />

                      <div>
                        <span>
                          {
                            purchase.category
                          }
                        </span>

                        <h3>
                          {purchase.make}{" "}
                          {purchase.model}
                        </h3>

                        <strong>
                          ₹
                          {Number(
                            purchase.price
                          ).toLocaleString()}
                        </strong>

                        <p>
                          Purchased:{" "}
                          {purchase.purchase_date
                            ? new Date(
                                purchase.purchase_date
                              ).toLocaleDateString()
                            : "N/A"}
                        </p>

                        <label>
                          ✓ Purchased
                        </label>
                      </div>

                    </div>
                  )
                )}

              </div>
            )}

          </div>

        </div>
      )}

      {/* ======================================================
          ADMIN DASHBOARD
      ====================================================== */}

      {showAdminDashboard &&
        currentUser?.role ===
          "admin" && (
          <div className="admin-layout">

            <aside className="admin-sidebar">

              <div className="admin-brand">
                🚗 AutoVault
              </div>

              <button className="active">
                ▣ Dashboard
              </button>

              <button
                onClick={() =>
                  document
                    .getElementById(
                      "admin-vehicles"
                    )
                    ?.scrollIntoView({
                      behavior: "smooth",
                    })
                }
              >
                🚘 Vehicles
              </button>

              <button
                onClick={() => {
                  clearVehicleForm();
                  setShowAddVehicle(true);
                }}
              >
                ＋ Add Vehicle
              </button>

              <button
                onClick={fetchAdminPurchases}
              >
                🧾 Purchases
              </button>

              <button
                onClick={() =>
                  setShowAdminDashboard(
                    false
                  )
                }
              >
                ← Back to Store
              </button>

              <div className="sidebar-bottom">
                <button
                  onClick={handleLogout}
                >
                  ↪ Logout
                </button>
              </div>

            </aside>

            <section className="admin-main">

              <div className="admin-topbar">

                <div>
                  <span className="section-label">
                    ADMIN PANEL
                  </span>

                  <h2>
                    Dashboard
                  </h2>

                  <p>
                    Welcome back,{" "}
                    {currentUser.name}
                  </p>
                </div>

                <button
                  className="outline-btn"
                  onClick={() =>
                    setShowAdminDashboard(
                      false
                    )
                  }
                >
                  Close
                </button>

              </div>

              {/* STAT CARDS */}

              <div className="admin-stats">

                <div className="stat-card">
                  <span>🚘</span>
                  <p>
                    Vehicle Models
                  </p>
                  <strong>
                    {vehicles.length}
                  </strong>
                </div>

                <div className="stat-card">
                  <span>📦</span>
                  <p>Total Stock</p>
                  <strong>
                    {totalStock}
                  </strong>
                </div>

                <div className="stat-card">
                  <span>💰</span>
                  <p>
                    Inventory Value
                  </p>
                  <strong>
                    ₹
                    {totalValue.toLocaleString()}
                  </strong>
                </div>

                <div className="stat-card">
                  <span>🧾</span>
                  <p>
                    Total Purchases
                  </p>
                  <strong>
                    {adminPurchases.length}
                  </strong>
                </div>

                <div className="stat-card">
                  <span>📈</span>
                  <p>
                    Total Revenue
                  </p>
                  <strong>
                    ₹
                    {totalRevenue.toLocaleString()}
                  </strong>
                </div>

              </div>

              {/* QUICK ACTIONS */}

              <div className="quick-actions">

                <button
                  onClick={() => {
                    clearVehicleForm();
                    setAdminMessage("");
                    setShowAddVehicle(
                      true
                    );
                  }}
                >
                  ＋ Add Vehicle
                </button>

                <button
                  onClick={
                    fetchAdminPurchases
                  }
                >
                  ↻ Refresh Purchases
                </button>

              </div>

              {/* RECENT PURCHASES */}

              <div className="admin-card">

                <div className="card-header">
                  <div>
                    <h3>
                      Recent Purchases
                    </h3>

                    <p>
                      Latest customer
                      transactions
                    </p>
                  </div>
                </div>

                {adminPurchaseLoading ? (
                  <div className="admin-empty">
                    Loading...
                  </div>
                ) : adminPurchases.length ===
                  0 ? (
                  <div className="admin-empty">
                    No purchases yet.
                  </div>
                ) : (
                  <div className="purchase-table">

                    {adminPurchases
                      .slice(0, 6)
                      .map(
                        (purchase) => (
                          <div
                            className="purchase-row"
                            key={
                              purchase.id
                            }
                          >

                            <div className="row-car">
                              <img
                                src={getCarImage(
                                  purchase.vehicle_id
                                )}
                                alt=""
                              />

                              <div>
                                <strong>
                                  {
                                    purchase.make
                                  }{" "}
                                  {
                                    purchase.model
                                  }
                                </strong>

                                <span>
                                  {
                                    purchase.user_name
                                  }{" "}
                                  •{" "}
                                  {
                                    purchase.user_email
                                  }
                                </span>
                              </div>
                            </div>

                            <strong>
                              ₹
                              {Number(
                                purchase.price
                              ).toLocaleString()}
                            </strong>

                            <span>
                              {purchase.purchase_date
                                ? new Date(
                                    purchase.purchase_date
                                  ).toLocaleDateString()
                                : "N/A"}
                            </span>

                            <label className="completed">
                              Completed
                            </label>

                          </div>
                        )
                      )}

                  </div>
                )}

              </div>

              {/* MANAGE VEHICLES */}

              <div
                id="admin-vehicles"
                className="admin-card"
              >

                <div className="card-header">

                  <div>
                    <h3>
                      Manage Vehicles
                    </h3>

                    <p>
                      Add, edit, restock or
                      remove vehicles.
                    </p>
                  </div>

                  <button
                    className="small-primary"
                    onClick={() => {
                      clearVehicleForm();
                      setShowAddVehicle(
                        true
                      );
                    }}
                  >
                    ＋ Add Vehicle
                  </button>

                </div>

                <div className="admin-table-wrapper">

                  <table className="admin-table">

                    <thead>
                      <tr>
                        <th>
                          Vehicle
                        </th>

                        <th>
                          Category
                        </th>

                        <th>
                          Price
                        </th>

                        <th>
                          Stock
                        </th>

                        <th>
                          Actions
                        </th>
                      </tr>
                    </thead>

                    <tbody>

                      {vehicles.map(
                        (vehicle) => (
                          <tr
                            key={
                              vehicle.id
                            }
                          >

                            <td>
                              <div className="table-vehicle">

                                <img
                                  src={getCarImage(
                                    vehicle.id
                                  )}
                                  alt=""
                                />

                                <div>
                                  <strong>
                                    {
                                      vehicle.make
                                    }{" "}
                                    {
                                      vehicle.model
                                    }
                                  </strong>

                                  <span>
                                    ID #
                                    {
                                      vehicle.id
                                    }
                                  </span>
                                </div>

                              </div>
                            </td>

                            <td>
                              {
                                vehicle.category
                              }
                            </td>

                            <td>
                              ₹
                              {Number(
                                vehicle.price
                              ).toLocaleString()}
                            </td>

                            <td>
                              <span
                                className={
                                  vehicle.quantity >
                                  0
                                    ? "table-stock"
                                    : "table-stock sold"
                                }
                              >
                                {
                                  vehicle.quantity
                                }
                              </span>
                            </td>

                            <td>

                              <div className="action-buttons">

                                <button
                                  className="edit"
                                  onClick={() =>
                                    openEditVehicle(
                                      vehicle
                                    )
                                  }
                                >
                                  Edit
                                </button>

                                <button
                                  className="restock"
                                  onClick={() => {
                                    setRestockVehicleId(
                                      vehicle.id
                                    );
                                    setRestockQuantity(
                                      ""
                                    );
                                  }}
                                >
                                  Restock
                                </button>

                                <button
                                  className="delete"
                                  onClick={() =>
                                    handleDeleteVehicle(
                                      vehicle.id
                                    )
                                  }
                                >
                                  Delete
                                </button>

                              </div>

                              {restockVehicleId ===
                                vehicle.id && (
                                <div className="restock-box">

                                  <input
                                    type="number"
                                    min="1"
                                    value={
                                      restockQuantity
                                    }
                                    onChange={(e) =>
                                      setRestockQuantity(
                                        e.target.value
                                      )
                                    }
                                    placeholder="Qty"
                                  />

                                  <button
                                    onClick={() =>
                                      handleRestockVehicle(
                                        vehicle.id
                                      )
                                    }
                                  >
                                    Add
                                  </button>

                                  <button
                                    onClick={() => {
                                      setRestockVehicleId(
                                        null
                                      );
                                      setRestockQuantity(
                                        ""
                                      );
                                    }}
                                  >
                                    Cancel
                                  </button>

                                </div>
                              )}

                            </td>

                          </tr>
                        )
                      )}

                    </tbody>

                  </table>

                </div>

              </div>

            </section>

          </div>
        )}

      {/* ======================================================
          LOGIN MODAL
      ====================================================== */}

      {showLogin && (
        <div
          className="modal-backdrop"
          onClick={() =>
            setShowLogin(false)
          }
        >

          <div
            className="auth-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="modal-close"
              onClick={() =>
                setShowLogin(false)
              }
            >
              ✕
            </button>

            <div className="auth-image">
              🚘
            </div>

            <div className="auth-content">

              <span className="section-label">
                AUTOVAULT
              </span>

              <h2>
                Welcome Back
              </h2>

              <p>
                Sign in to continue to
                your account.
              </p>

              <form
                onSubmit={handleLogin}
              >

                <label>
                  Email
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) =>
                      setLoginEmail(
                        e.target.value
                      )
                    }
                    placeholder="you@example.com"
                    required
                  />
                </label>

                <label>
                  Password
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) =>
                      setLoginPassword(
                        e.target.value
                      )
                    }
                    placeholder="••••••••"
                    required
                  />
                </label>

                <button
                  className="primary-btn large"
                  type="submit"
                >
                  Login
                </button>

              </form>

              {loginMessage && (
                <div className="form-message">
                  {loginMessage}
                </div>
              )}

              <p className="auth-switch">
                Don't have an account?{" "}
                <button
                  onClick={() => {
                    setShowLogin(false);
                    setShowRegister(true);
                  }}
                >
                  Register
                </button>
              </p>

            </div>

          </div>

        </div>
      )}

      {/* ======================================================
          REGISTER MODAL
      ====================================================== */}

      {showRegister && (
        <div
          className="modal-backdrop"
          onClick={() =>
            setShowRegister(false)
          }
        >

          <div
            className="auth-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="modal-close"
              onClick={() =>
                setShowRegister(false)
              }
            >
              ✕
            </button>

            <div className="auth-image register">
              🏎️
            </div>

            <div className="auth-content">

              <span className="section-label">
                AUTOVAULT
              </span>

              <h2>
                Create Account
              </h2>

              <p>
                Join AutoVault today.
              </p>

              <form
                onSubmit={handleRegister}
              >

                <label>
                  Full Name
                  <input
                    type="text"
                    value={name}
                    onChange={(e) =>
                      setName(
                        e.target.value
                      )
                    }
                    placeholder="Your name"
                    required
                  />
                </label>

                <label>
                  Email
                  <input
                    type="email"
                    value={email}
                    onChange={(e) =>
                      setEmail(
                        e.target.value
                      )
                    }
                    placeholder="you@example.com"
                    required
                  />
                </label>

                <label>
                  Password
                  <input
                    type="password"
                    value={password}
                    onChange={(e) =>
                      setPassword(
                        e.target.value
                      )
                    }
                    placeholder="Create a password"
                    required
                  />
                </label>

                <button
                  className="primary-btn large"
                  type="submit"
                >
                  Create Account
                </button>

              </form>

              {registerMessage && (
                <div className="form-message">
                  {registerMessage}
                </div>
              )}

              <p className="auth-switch">
                Already have an account?{" "}
                <button
                  onClick={() => {
                    setShowRegister(false);
                    setShowLogin(true);
                  }}
                >
                  Login
                </button>
              </p>

            </div>

          </div>

        </div>
      )}

      {/* ======================================================
          ADD VEHICLE
      ====================================================== */}

      {showAddVehicle && (
        <div
          className="modal-backdrop"
          onClick={() =>
            setShowAddVehicle(false)
          }
        >

          <div
            className="form-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="form-modal-header">

              <div>
                <span className="section-label">
                  INVENTORY
                </span>

                <h2>
                  Add Vehicle
                </h2>
              </div>

              <button
                className="modal-close"
                onClick={() =>
                  setShowAddVehicle(false)
                }
              >
                ✕
              </button>

            </div>

            <form
              onSubmit={handleAddVehicle}
            >

              <input
                placeholder="Make"
                value={vehicleMake}
                onChange={(e) =>
                  setVehicleMake(
                    e.target.value
                  )
                }
                required
              />

              <input
                placeholder="Model"
                value={vehicleModel}
                onChange={(e) =>
                  setVehicleModel(
                    e.target.value
                  )
                }
                required
              />

              <input
                placeholder="Category"
                value={vehicleCategory}
                onChange={(e) =>
                  setVehicleCategory(
                    e.target.value
                  )
                }
                required
              />

              <input
                type="number"
                min="0"
                placeholder="Price"
                value={vehiclePrice}
                onChange={(e) =>
                  setVehiclePrice(
                    e.target.value
                  )
                }
                required
              />

              <input
                type="number"
                min="0"
                placeholder="Quantity"
                value={vehicleQuantity}
                onChange={(e) =>
                  setVehicleQuantity(
                    e.target.value
                  )
                }
                required
              />

              <button
                className="primary-btn large"
                type="submit"
              >
                Add Vehicle
              </button>

              {adminMessage && (
                <div className="form-message">
                  {adminMessage}
                </div>
              )}

            </form>

          </div>

        </div>
      )}

      {/* ======================================================
          EDIT VEHICLE
      ====================================================== */}

      {showEditVehicle && (
        <div
          className="modal-backdrop"
          onClick={() =>
            setShowEditVehicle(false)
          }
        >

          <div
            className="form-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="form-modal-header">

              <div>
                <span className="section-label">
                  INVENTORY
                </span>

                <h2>
                  Edit Vehicle
                </h2>
              </div>

              <button
                className="modal-close"
                onClick={() =>
                  setShowEditVehicle(false)
                }
              >
                ✕
              </button>

            </div>

            <form
              onSubmit={handleUpdateVehicle}
            >

              <input
                placeholder="Make"
                value={vehicleMake}
                onChange={(e) =>
                  setVehicleMake(
                    e.target.value
                  )
                }
                required
              />

              <input
                placeholder="Model"
                value={vehicleModel}
                onChange={(e) =>
                  setVehicleModel(
                    e.target.value
                  )
                }
                required
              />

              <input
                placeholder="Category"
                value={vehicleCategory}
                onChange={(e) =>
                  setVehicleCategory(
                    e.target.value
                  )
                }
                required
              />

              <input
                type="number"
                min="0"
                placeholder="Price"
                value={vehiclePrice}
                onChange={(e) =>
                  setVehiclePrice(
                    e.target.value
                  )
                }
                required
              />

              <input
                type="number"
                min="0"
                placeholder="Quantity"
                value={vehicleQuantity}
                onChange={(e) =>
                  setVehicleQuantity(
                    e.target.value
                  )
                }
                required
              />

              <button
                className="primary-btn large"
                type="submit"
              >
                Save Changes
              </button>

              {adminMessage && (
                <div className="form-message">
                  {adminMessage}
                </div>
              )}

            </form>

          </div>

        </div>
      )}

      <footer className="footer">
        <div>
          <strong>
            🚗 AutoVault
          </strong>

          <span>
            Premium Dealership Inventory
          </span>
        </div>

        <span>
          © 2026 AutoVault
        </span>
      </footer>

    </div>
  );
}

export default App;