import { useState } from "react";
import {
  Tag,
  Percent,
  Calendar,
  Plus,
  Search,
  Trash2,
  CheckCircle,
  X
} from "lucide-react";

const PRIMARY = "#8b1c4a";

const AdminOffers = () => {

  const [offers, setOffers] = useState([
    {
      id: 1,
      name: "New Year Sale",
      code: "FLY2026",
      discount: 20,
      route: "ALL ROUTES",
      expiry: "2026-01-31",
      status: "Active"
    },
    {
      id: 2,
      name: "Student Discount",
      code: "STUDENT15",
      discount: 15,
      route: "DOMESTIC",
      expiry: "2025-12-15",
      status: "Expired"
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    discount: "",
    route: "",
    expiry: ""
  });

  // PROMO GENERATOR
  const generateCode = () => {
    const code = "AIR" + Math.floor(1000 + Math.random() * 9000);
    setForm({ ...form, code });
  };

  // CREATE OFFER
  const createOffer = () => {

    if (!form.name || !form.discount || !form.expiry) return;

    setOffers([
      {
        id: Date.now(),
        ...form,
        status: "Active"
      },
      ...offers
    ]);

    setShowModal(false);
    setForm({ name: "", discount: "", route: "", expiry: "" });
  };

  // TOGGLE STATUS
  const toggleStatus = (id) => {

    setOffers(
      offers.map(o =>
        o.id === id
          ? {
              ...o,
              status: o.status === "Active" ? "Expired" : "Active"
            }
          : o
      )
    );
  };

  // DELETE OFFER
  const deleteOffer = (id) => {
    setOffers(offers.filter(o => o.id !== id));
  };

  // FILTER
  const filtered = offers.filter(o =>
    o.name.toLowerCase().includes(search.toLowerCase()) ||
    o.code?.toLowerCase().includes(search.toLowerCase())
  );

  // STATS
  const total = offers.length;
  const active = offers.filter(o => o.status === "Active").length;
  const expired = offers.filter(o => o.status === "Expired").length;

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">

        <div>
          <h2 className="text-2xl font-bold">Offers & Promotions</h2>
          <p className="text-sm text-gray-500">
            Manage airline discounts & marketing campaigns
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-[#8b1c4a] text-white px-5 py-2 rounded-lg shadow"
        >
          <Plus size={18} /> Create Offer
        </button>

      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-5">

        <StatCard title="Total Offers" value={total} icon={<Tag />} />
        <StatCard title="Active Campaigns" value={active} icon={<CheckCircle />} />
        <StatCard title="Expired Offers" value={expired} icon={<Calendar />} />

      </div>

      {/* FILTER BAR */}
      <div className="bg-white p-4 rounded-xl shadow flex justify-between items-center">

        <div className="font-medium text-sm text-gray-600">
          Promotional Campaigns
        </div>

        <div className="relative">

          <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />

          <input
            placeholder="Search offers..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border rounded-lg pl-10 pr-4 py-2 text-sm"
          />

        </div>

      </div>

      {/* OFFER LIST */}
      <div className="grid md:grid-cols-2 gap-5">

        {filtered.map(o => (

          <div
            key={o.id}
            className="bg-white rounded-xl shadow p-5 border-l-4"
            style={{
              borderColor:
                o.status === "Active" ? "#22c55e" : "#ef4444"
            }}
          >

            <div className="flex justify-between">

              <div>
                <h4 className="font-semibold text-lg">{o.name}</h4>

                <p className="text-sm text-gray-500 mt-1">
                  Promo Code:
                  <span className="font-bold ml-1">{o.code}</span>
                </p>

              </div>

              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold
                ${o.status === "Active"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"}`}
              >
                {o.status}
              </span>

            </div>

            <div className="grid grid-cols-2 gap-3 mt-4 text-sm">

              <p className="flex items-center gap-2">
                <Percent size={16} /> {o.discount}% OFF
              </p>

              <p className="flex items-center gap-2">
                <Tag size={16} /> {o.route || "ALL"}
              </p>

              <p className="flex items-center gap-2 col-span-2">
                <Calendar size={16} /> Valid till {o.expiry}
              </p>

            </div>

            <div className="flex justify-end gap-3 mt-4">

              <button
                onClick={() => toggleStatus(o.id)}
                className="text-sm px-3 py-1 border rounded hover:bg-gray-100"
              >
                Toggle Status
              </button>

              <button
                onClick={() => deleteOffer(o.id)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 size={18} />
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* CREATE MODAL */}
      {showModal && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white p-6 rounded-xl w-full max-w-md space-y-4">

            <div className="flex justify-between">
              <h3 className="font-bold">Create Offer</h3>
              <X className="cursor-pointer" onClick={() => setShowModal(false)} />
            </div>

            <input
              placeholder="Offer Name"
              className="border p-2 rounded w-full"
              onChange={e => setForm({ ...form, name: e.target.value })}
            />

            <div className="flex gap-2">

              <input
                placeholder="Discount %"
                type="number"
                className="border p-2 rounded w-full"
                onChange={e => setForm({ ...form, discount: e.target.value })}
              />

              <button
                onClick={generateCode}
                className="bg-gray-100 px-3 rounded text-sm"
              >
                Generate Code
              </button>

            </div>

            <input
              placeholder="Route (Domestic / International)"
              className="border p-2 rounded w-full"
              onChange={e => setForm({ ...form, route: e.target.value })}
            />

            <input
              type="date"
              className="border p-2 rounded w-full"
              onChange={e => setForm({ ...form, expiry: e.target.value })}
            />

            <button
              onClick={createOffer}
              className="bg-[#8b1c4a] text-white w-full py-2 rounded"
            >
              Publish Offer
            </button>

          </div>

        </div>

      )}

    </div>
  );
};

// KPI CARD
const StatCard = ({ title, value, icon }) => (

  <div className="bg-white p-5 rounded-xl shadow flex justify-between items-center">

    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="text-xl font-bold mt-1">{value}</h3>
    </div>

    <div className="bg-[#8b1c4a]/10 p-3 rounded-lg text-[#8b1c4a]">
      {icon}
    </div>

  </div>
);

export default AdminOffers;
