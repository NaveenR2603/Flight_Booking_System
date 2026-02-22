import React, { useState, useMemo } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const PRIMARY = "#8b1c4a";

/* ================= CONTACT TEMPLATE ================= */

const createPassenger = (id) => ({
  id,
  name: "",
  gender: "",
  phone: "",
  email: ""
});

const StepDetails = ({ bookingData, setBookingData, nextStep }) => {

  /* ================= PASSENGER COUNT ================= */

  const totalPassengers = useMemo(() => {

    const adults = Number(bookingData?.passengers?.adults) || 0;
    const children = Number(bookingData?.passengers?.children) || 0;
    const infants = Number(bookingData?.passengers?.infants) || 0;

    const total = adults + children + infants;

    return total > 0 ? total : 1;

  }, [bookingData?.passengers]);

  /* ================= CONTACT STATE ================= */

  const [contacts, setContacts] = useState(() =>
    Array.from({ length: totalPassengers }, (_, i) =>
      createPassenger(i + 1)
    )
  );

  const [error, setError] = useState("");

  /* ================= NORMALIZE COUNT (NO useEffect) ================= */

  const normalizedContacts = useMemo(() => {

    if (contacts.length === totalPassengers) return contacts;

    if (contacts.length < totalPassengers) {

      const extra = Array.from(
        { length: totalPassengers - contacts.length },
        (_, i) => createPassenger(contacts.length + i + 1)
      );

      return [...contacts, ...extra];
    }

    return contacts.slice(0, totalPassengers);

  }, [contacts, totalPassengers]);

  /* ================= UPDATE FIELD ================= */

  const updateField = (index, field, value) => {

    const updated = [...normalizedContacts];

    updated[index] = {
      ...updated[index],
      [field]: value
    };

    setContacts(updated);
  };

  /* ================= VALIDATION ================= */

  const validateForm = () => {

    for (let i = 0; i < normalizedContacts.length; i++) {

      const p = normalizedContacts[i];

      if (!p.name || !p.gender) {
        setError(`Passenger ${i + 1}: Name & Gender required`);
        return false;
      }

      if (!p.email || !p.email.includes("@")) {
        setError(`Passenger ${i + 1}: Invalid email`);
        return false;
      }

      if (!p.phone || p.phone.length < 10) {
        setError(`Passenger ${i + 1}: Invalid mobile number`);
        return false;
      }
    }

    setError("");
    return true;
  };

  /* ================= CONTINUE ================= */

  const handleContinue = () => {

    if (!validateForm()) return;

    setBookingData(prev => ({
      ...prev,
      contacts: normalizedContacts
    }));

    nextStep();
  };

  /* ================= UI ================= */

  return (

    
      <div className="min-h-[calc(100vh-80px)] bg-[#f4f7fb] py-6">

      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">

        {/* HEADER */}

        <h2 className="text-2xl font-bold text-[#8b1c4a] mb-2">
          Passenger Details
        </h2>

        <p className="text-sm text-gray-500 mb-6">
          Enter details exactly as per government ID
        </p>

        {/* PASSENGERS */}

        {normalizedContacts.map((p, index) => (

          <div
            key={p.id}
            className="border rounded-lg p-5 mb-6 bg-[#fafafa]"
          >

            <h3 className="font-semibold mb-4">
              Passenger {index + 1}
            </h3>

            <div className="grid md:grid-cols-2 gap-4">

              {/* NAME */}

              <input
                value={p.name}
                onChange={e => updateField(index, "name", e.target.value)}
                placeholder="Full Name"
                className="border p-3 rounded-lg"
              />

              {/* GENDER */}

              <select
                value={p.gender}
                onChange={e => updateField(index, "gender", e.target.value)}
                className="border p-3 rounded-lg"
              >
                <option value="">Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>

              {/* PHONE */}

              <div className="md:col-span-2">

  <label className="text-sm font-medium text-gray-600 mb-1 block">
    Mobile Number
  </label>

  <div className="border rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#8b1c4a]">

    <PhoneInput
      country="in"
      value={p.phone}
      onChange={(val) => updateField(index, "phone", val)}
      inputStyle={{
        width: "100%",
        height: "48px",
        border: "none",
        fontSize: "15px",
        paddingLeft: "58px" // FIX +91 spacing
      }}
      buttonStyle={{
        border: "none",
        background: "white"
      }}
      containerStyle={{
        width: "100%"
      }}
      dropdownStyle={{
        zIndex: 1000
      }}
    />

  </div>

</div>
cd 

              {/* EMAIL */}

              <input
                value={p.email}
                onChange={e => updateField(index, "email", e.target.value)}
                placeholder="Email Address"
                className="border p-3 rounded-lg md:col-span-2"
              />

            </div>

          </div>

        ))}

        {/* ERROR */}

        {error && (
          <p className="text-red-600 text-sm mb-4">
            {error}
          </p>
        )}

        {/* ACTION */}

        <div className="flex justify-end">

          <button
            onClick={handleContinue}
            className="px-10 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition"
            style={{ backgroundColor: PRIMARY }}
          >
            Continue →
          </button>

        </div>

      </div>

    </div>

  );
};

export default StepDetails;
