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

export default function AdminDashboard() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const [users, setUsers] = useState<User[]>([]);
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

  const deleteCard = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this card?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/cards/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCards(cards.filter((card) => card._id !== id));
    } catch (err: any) {
      alert(err.response?.data?.message || "Error deleting card");
    }
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/users", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUsers();
  }, [token]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/cards", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setCards(res.data))
      .catch((err) => console.error(err));
  }, [token]);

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

  const startEditing = (card: any) => {
    setEditingCardId(card._id);
    setEditedCard({ ...card });
  };

  const cancelEditing = () => {
    setEditingCardId(null);
    setEditedCard({});
  };

  const updateCard = async () => {
    if (!editingCardId) return;
    try {
      await axios.put(
        `http://localhost:5000/api/cards/${editingCardId}`,
        editedCard,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setEditingCardId(null);
      setEditedCard({});
    } catch (err: any) {
      console.error(err.response?.data?.message || "Failed to update card");
    }
  };

  return (
    <>
      <Navbar />

      <div className="flex min-h-screen bg-gray-100">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-lg p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Admin Panel
            </h2>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => setShowForm(!showForm)}
                className="w-full text-left px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
              >
                {showForm ? "Hide User Form" : "Create User"}
              </button>
              <button
                onClick={() => setIsCardFormVisible(!isCardFormVisible)}
                className="w-full text-left px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
              >
                {isCardFormVisible ? "Hide Card Form" : "Create Card"}
              </button>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="mt-10 w-full px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition"
          >
            Logout
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">
            Admin Dashboard
          </h1>

          {/* User Form */}
          {showForm && (
            <div className="max-w-lg bg-white rounded-xl shadow-md border p-6 mb-10">
              <h2 className="text-xl font-semibold text-gray-700 mb-4">
                Create User / Manager
              </h2>
              <div className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Username"
                  className="border p-3 rounded-lg"
                  value={newUser.username}
                  onChange={(e) =>
                    setNewUser({ ...newUser, username: e.target.value })
                  }
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="border p-3 rounded-lg"
                  value={newUser.email}
                  onChange={(e) =>
                    setNewUser({ ...newUser, email: e.target.value })
                  }
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="border p-3 rounded-lg"
                  value={newUser.password}
                  onChange={(e) =>
                    setNewUser({ ...newUser, password: e.target.value })
                  }
                />
                <select
                  className="border p-3 rounded-lg"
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
                  className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
                >
                  Create User
                </button>
              </div>
            </div>
          )}

          {/* Card Form */}
          {isCardFormVisible && (
            <div className="max-w-2xl bg-white rounded-xl shadow-md border p-6 mb-10">
              <h2 className="text-xl font-semibold text-gray-700 mb-6">
                Create Card
              </h2>
              <div className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Title"
                  className="border p-3 rounded-lg"
                  value={newCard.title}
                  onChange={(e) =>
                    setNewCard({ ...newCard, title: e.target.value })
                  }
                />
                <textarea
                  placeholder="Description"
                  className="border p-3 rounded-lg resize-none"
                  rows={4}
                  value={newCard.description}
                  onChange={(e) =>
                    setNewCard({ ...newCard, description: e.target.value })
                  }
                />

                <select
                  value={newCard.assignedTo}
                  onChange={(e) => {
                    const selectedUser = users.find(
                      (u) => u._id === e.target.value
                    );
                    setNewCard({
                      ...newCard,
                      assignedTo: e.target.value,
                      gmail: selectedUser?.email || "",
                    });
                  }}
                  className="border p-3 rounded-lg"
                >
                  <option value="">Select User</option>
                  {users.map((user) => (
                    <option key={user._id} value={user._id}>
                      {user.email}
                    </option>
                  ))}
                </select>

                {newCard.assignedTo && (
                  <p className="text-sm text-gray-600">
                    Selected Email: {newCard.gmail}
                  </p>
                )}

                {[ 
                  { label: "Profile Image URL", field: "profileImage" },
                  { label: "Background Image URL", field: "backgroundImage" },
                  { label: "Location", field: "location" },
                  { label: "Domain Role", field: "domainRole" },
                  { label: "Twitter URL", field: "twitter" },
                  { label: "Instagram URL", field: "instagram" },
                  { label: "Facebook URL", field: "facebook" },
                  { label: "Contact No", field: "contactNo" },
                  { label: "Company Name", field: "companyName" },
                  { label: "Company Description", field: "companyDescription" },
                ].map(({ label, field }) => (
                  <input
                    key={field}
                    type="text"
                    placeholder={label}
                    className="border p-3 rounded-lg"
                    value={(newCard as any)[field]}
                    onChange={(e) =>
                      setNewCard({ ...newCard, [field]: e.target.value })
                    }
                  />
                ))}

                <button
                  onClick={createCard}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
                >
                  Create Card
                </button>
              </div>
            </div>
          )}

          {/* Cards List */}
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            All Cards
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <div
                key={card._id}
                className="bg-white border rounded-xl shadow-md hover:shadow-xl transition p-5"
              >
                {/* Card Title */}
                <div className="flex items-center justify-between mb-3">
                  {editingCardId === card._id ? (
                    <input
                      type="text"
                      className="border p-2 rounded w-2/3"
                      value={editedCard.title}
                      onChange={(e) =>
                        setEditedCard({ ...editedCard, title: e.target.value })
                      }
                    />
                  ) : (
                    <h3 className="font-semibold text-lg text-gray-900">
                      {card.title}
                    </h3>
                  )}
                  {card.domainRole && (
                    <span className="text-xs px-2 py-1 bg-blue-100 text-blue-600 rounded-full font-medium">
                      {card.domainRole}
                    </span>
                  )}
                </div>

                {/* Card Body */}
                {editingCardId === card._id ? (
                  <div className="flex flex-col gap-2">
                    {[ 
                      { label: "Description", field: "description" },
                      { label: "Profile Image URL", field: "profileImage" },
                      { label: "Background Image URL", field: "backgroundImage" },
                      { label: "Location", field: "location" },
                      { label: "Domain Role", field: "domainRole" },
                      { label: "Gmail", field: "gmail" },
                      { label: "Twitter", field: "twitter" },
                      { label: "Instagram", field: "instagram" },
                      { label: "Facebook", field: "facebook" },
                      { label: "Contact No", field: "contact" },
                      { label: "Company Name", field: "companyName" },
                      { label: "Company Description", field: "companyDescription" },
                    ].map(({ label, field }) => (
                      <input
                        key={field}
                        type="text"
                        placeholder={label}
                        className="border p-2 rounded w-full"
                        value={(editedCard as any)[field] || ""}
                        onChange={(e) =>
                          setEditedCard({
                            ...editedCard,
                            [field]: e.target.value,
                          })
                        }
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-sm text-gray-700 space-y-1">
                    <p>{card.description}</p>
                    <p><strong>Location:</strong> {card.location}</p>
                    <p><strong>Gmail:</strong> {card.gmail}</p>
                    <p><strong>Twitter:</strong> {card.twitter}</p>
                    <p><strong>Instagram:</strong> {card.instagram}</p>
                    <p><strong>Facebook:</strong> {card.facebook}</p>
                    <p><strong>Contact:</strong> {card.contactNo}</p>
                    <p><strong>Company:</strong> {card.companyName}</p>
                  </div>
                )}

                {/* Card Footer */}
                {card.assignedTo && (
                  <p className="text-xs text-gray-500 mt-2">
                    Assigned to: {card.assignedTo.username}
                  </p>
                )}

                {/* Actions */}
                <div className="mt-4 flex gap-2">
                  {editingCardId === card._id ? (
                    <>
                      <button
                        onClick={updateCard}
                        className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEditing}
                        className="bg-gray-400 text-white px-3 py-1 rounded text-sm hover:bg-gray-500"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => startEditing(card)}
                        className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteCard(card._id)}
                        className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </>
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
