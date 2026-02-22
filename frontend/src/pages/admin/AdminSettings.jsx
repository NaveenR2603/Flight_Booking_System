import { useState } from "react";
import {
  User,
  Lock,
  Bell,
  Globe,
  CreditCard,
  Server,
  ShieldCheck,
} from "lucide-react";

const PRIMARY = "#8b1c4a";

const AdminSettings = () => {

  const [profile, setProfile] = useState({
    name: "Dilip G",
    email: "admin@airline.com",
    role: "Super Admin",
  });

  const [preferences, setPreferences] = useState({
    currency: "INR",
    timezone: "Asia/Kolkata",
    darkMode: false,
    maintenance: false,
  });

  const [notifications, setNotifications] = useState({
    bookings: true,
    payments: true,
    refunds: true,
  });

  const [security, setSecurity] = useState({
    twoFactor: true,
    sessionTimeout: 30,
  });

  const saveSettings = () => {
    alert("Settings saved successfully");
  };

  return (
    <div className="p-6 space-y-8 bg-gray-50 min-h-screen">

      {/* HEADER */}

      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          System Settings
        </h2>
        <p className="text-gray-500 text-sm">
          Configure airline platform preferences and security policies
        </p>
      </div>

      {/* GRID */}

      <div className="grid lg:grid-cols-2 gap-6">

        {/* PROFILE SETTINGS */}

        <Card icon={<User />} title="Admin Profile">

          <Input
            label="Full Name"
            value={profile.name}
            onChange={(v) =>
              setProfile({ ...profile, name: v })
            }
          />

          <Input
            label="Email Address"
            value={profile.email}
            onChange={(v) =>
              setProfile({ ...profile, email: v })
            }
          />

          <Input
            label="Role"
            value={profile.role}
            disabled
          />

        </Card>

        {/* SECURITY */}

        <Card icon={<ShieldCheck />} title="Security Controls">

          <Toggle
            label="Two Factor Authentication"
            value={security.twoFactor}
            onChange={(v) =>
              setSecurity({ ...security, twoFactor: v })
            }
          />

          <Select
            label="Session Timeout (minutes)"
            value={security.sessionTimeout}
            options={[15, 30, 60, 120]}
            onChange={(v) =>
              setSecurity({ ...security, sessionTimeout: v })
            }
          />

        </Card>

        {/* SYSTEM PREFERENCES */}

        <Card icon={<Globe />} title="System Preferences">

          <Select
            label="Default Currency"
            value={preferences.currency}
            options={["INR", "USD", "EUR", "AED"]}
            onChange={(v) =>
              setPreferences({ ...preferences, currency: v })
            }
          />

          <Select
            label="Timezone"
            value={preferences.timezone}
            options={[
              "Asia/Kolkata",
              "Asia/Dubai",
              "Europe/London",
              "America/New_York",
            ]}
            onChange={(v) =>
              setPreferences({ ...preferences, timezone: v })
            }
          />

          <Toggle
            label="Maintenance Mode"
            value={preferences.maintenance}
            onChange={(v) =>
              setPreferences({ ...preferences, maintenance: v })
            }
          />

        </Card>

        {/* NOTIFICATIONS */}

        <Card icon={<Bell />} title="Notification Settings">

          <Toggle
            label="New Bookings"
            value={notifications.bookings}
            onChange={(v) =>
              setNotifications({ ...notifications, bookings: v })
            }
          />

          <Toggle
            label="Payment Updates"
            value={notifications.payments}
            onChange={(v) =>
              setNotifications({ ...notifications, payments: v })
            }
          />

          <Toggle
            label="Refund Requests"
            value={notifications.refunds}
            onChange={(v) =>
              setNotifications({ ...notifications, refunds: v })
            }
          />

        </Card>

        {/* PAYMENT GATEWAY */}

        <Card icon={<CreditCard />} title="Payment Gateway">

          <Input label="Merchant ID" value="PG-784512" />
          <Input label="API Key" value="************" />
          <Toggle label="Gateway Enabled" value />

        </Card>

        {/* SERVER STATUS */}

        <Card icon={<Server />} title="System Infrastructure">

          <Status label="Booking Service" value="Online" />
          <Status label="Payment Service" value="Online" />
          <Status label="Notification Engine" value="Online" />
          <Status label="Database Cluster" value="Healthy" />

        </Card>

      </div>

      {/* SAVE BUTTON */}

      <div className="flex justify-end">

        <button
          onClick={saveSettings}
          className="px-6 py-3 rounded-lg text-white font-semibold shadow"
          style={{ backgroundColor: PRIMARY }}
        >
          Save Changes
        </button>

      </div>

    </div>
  );
};

// ---------------- REUSABLE UI COMPONENTS ----------------

const Card = ({ icon, title, children }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-4">

      <div className="flex items-center gap-3 mb-2">

        <div
          className="p-2 rounded-lg text-white"
          style={{ background: PRIMARY }}
        >
          {icon}
        </div>

        <h3 className="font-semibold text-lg">
          {title}
        </h3>

      </div>

      {children}

    </div>
  );
};

const Input = ({ label, value, onChange, disabled }) => {
  return (
    <div>
      <label className="text-sm text-gray-600">
        {label}
      </label>

      <input
        value={value}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full border mt-1 px-3 py-2 rounded-lg focus:ring-2 focus:ring-[#8b1c4a] outline-none"
      />
    </div>
  );
};

const Select = ({ label, value, options, onChange }) => {
  return (
    <div>
      <label className="text-sm text-gray-600">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border mt-1 px-3 py-2 rounded-lg focus:ring-2 focus:ring-[#8b1c4a] outline-none"
      >
        {options.map((opt) => (
          <option key={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
};

const Toggle = ({ label, value, onChange }) => {
  return (
    <div className="flex justify-between items-center">

      <span className="text-sm text-gray-700">
        {label}
      </span>

      <button
        onClick={() => onChange?.(!value)}
        className={`w-12 h-6 flex items-center rounded-full p-1 transition ${
          value ? "bg-[#8b1c4a]" : "bg-gray-300"
        }`}
      >
        <div
          className={`bg-white w-4 h-4 rounded-full shadow transform transition ${
            value ? "translate-x-6" : ""
          }`}
        />

      </button>

    </div>
  );
};

const Status = ({ label, value }) => {
  return (
    <div className="flex justify-between text-sm">

      <span className="text-gray-600">
        {label}
      </span>

      <span className="font-semibold text-green-600">
        {value}
      </span>

    </div>
  );
};

export default AdminSettings;
