import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

type Card = {
  _id: string;
  title: string;
  description: string;
  assignedTo?: {
    username: string;
    [key: string]: any;
  };
  profileImage?: string;
  backgroundImage?: string;
  location?: string;
  domainRole?: string;
  gmail?: string;
  twitter?: string;
  instagram?: string;
  facebook?: string;
  contactNo?: string;
  companyName?: string;
  companyDescription?: string;
};

type User = {
  _id: string;
  username: string;
  email: string;
  role: string;
};

export default function ManagerDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [editedCard, setEditedCard] = useState<any>({});
  const [showForm, setShowForm] = useState(false);
  const [isCardFormVisible, setIsCardFormVisible] = useState(false);
  const [cards, setCards] = useState<Card[]>([]);
  const [newCard, setNewCard] = useState({
    title: "",
    description: "",
    assignedTo: "",
    profileImage: "",
    backgroundImage: "",
    location: "",
    domainRole: "",
    gmail: "",
    twitter: "",
    instagram: "",
    facebook: "",
    contactNo: "",
    companyName: "",
    companyDescription: "",
  });

  const [newUser, setNewUser] = useState({
    username: "",
    email: "",
    password: "",
    role: "User",
  });
  const token = localStorage.getItem("token");

  // Fetch cards
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/cards", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setCards(res.data))
      .catch((err) => console.error(err));
  }, [token]);

  // Create Card
  const createCard = async () => {
    try {
      await axios.post("http://localhost:5000/api/cards", newCard, {
        headers: { Authorization: `Bearer ${token}` },
      });
      window.location.reload();
    } catch (err: any) {
      alert(err.response?.data?.message || "Error creating card");
    }
  };

  // Create User (Admin only)
  const createUser = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", newUser, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("User created successfully!");
      setNewUser({ username: "", email: "", password: "", role: "User" });
    } catch (err: any) {
      alert(err.response?.data?.message || "Error creating user");
    }
  };

  return (
    <>
      <Navbar />

      <div className="flex min-h-screen bg-gray-100">
        {/* Sidebar */}
        <aside className="w-64 bg-blue-700 text-white fixed top-0 left-0 h-full flex flex-col shadow-lg">
          <div className="p-6 font-bold text-xl border-b border-blue-500">
            Manager Panel
          </div>
          <nav className="flex-1 p-4 space-y-3">
            <button
              onClick={() => setShowForm(!showForm)}
              className="w-full text-left px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              {showForm ? "Hide User Form" : "Create User"}
            </button>
            <button
              onClick={() => setIsCardFormVisible(!isCardFormVisible)}
              className="w-full text-left px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              {isCardFormVisible ? "Hide Card Form" : "Create Card"}
            </button>
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 ml-64 p-8">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">
            Manager Dashboard
          </h1>

          {/* User Form */}
          {showForm && (
            <div className="p-6 bg-white shadow-lg rounded-xl border mb-8">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">
                Create User / Manager
              </h2>
              <div className="grid gap-4">
                <input
                  type="text"
                  placeholder="Username"
                  className="input-field"
                  value={newUser.username}
                  onChange={(e) =>
                    setNewUser({ ...newUser, username: e.target.value })
                  }
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="input-field"
                  value={newUser.email}
                  onChange={(e) =>
                    setNewUser({ ...newUser, email: e.target.value })
                  }
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="input-field"
                  value={newUser.password}
                  onChange={(e) =>
                    setNewUser({ ...newUser, password: e.target.value })
                  }
                />
                <select
                  className="input-field"
                  value={newUser.role}
                  onChange={(e) =>
                    setNewUser({ ...newUser, role: e.target.value })
                  }
                >
                  <option value="User">User</option>
                  <option value="Manager">Manager</option>
                </select>
                <button
                  onClick={createUser}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-semibold"
                >
                  Create User
                </button>
              </div>
            </div>
          )}

          {/* Card Form */}
          {isCardFormVisible && (
            <div className="p-6 bg-white shadow-lg rounded-xl border mb-8">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">
                Create Card
              </h2>
              <div className="grid gap-4">
                {Object.keys(newCard).map((field) => (
                  <input
                    key={field}
                    type="text"
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    className="input-field"
                    value={(newCard as any)[field]}
                    onChange={(e) =>
                      setNewCard({ ...newCard, [field]: e.target.value })
                    }
                  />
                ))}
                <button
                  onClick={createCard}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-semibold"
                >
                  Create Card
                </button>
              </div>
            </div>
          )}

          {/* Cards */}
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">All Cards</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <div
                key={card._id}
                className="bg-white shadow-md rounded-xl border p-5 hover:shadow-lg transition flex flex-col"
              >
                {/* Background Image */}
                {card.backgroundImage && (
                  <div
                    className="h-32 w-full rounded-lg mb-4 bg-cover bg-center"
                    style={{ backgroundImage: `url(${card.backgroundImage})` }}
                  />
                )}

                {/* Profile */}
                <div className="flex items-center gap-3 mb-3">
                  {card.profileImage && (
                    <img
                      src={card.profileImage}
                      alt="profile"
                      className="w-12 h-12 rounded-full object-cover border"
                    />
                  )}
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">
                      {card.title}
                    </h3>
                    {card.domainRole && (
                      <span className="text-sm text-blue-600 font-medium">
                        {card.domainRole}
                      </span>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-700 mb-3 line-clamp-3">
                  {card.description}
                </p>

                {/* Meta */}
                <div className="text-sm text-gray-600 space-y-1">
                  {card.assignedTo && (
                    <p>
                      <strong>Assigned:</strong> {card.assignedTo.username}
                    </p>
                  )}
                  {card.companyName && (
                    <p>
                      <strong>Company:</strong> {card.companyName}
                    </p>
                  )}
                  {card.location && (
                    <p>
                      <strong>Location:</strong> {card.location}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      <Footer />
    </>
  );
}
