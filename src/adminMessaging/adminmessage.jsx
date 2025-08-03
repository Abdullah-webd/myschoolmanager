"use client";
import { useState } from "react";
import { postData } from "@/api/api";

export default function TendMessagePage() {
  const [sendTo, setSendTo] = useState("email");
  const [emails, setEmails] = useState([""]);
  const [phones, setPhones] = useState([""]);
  const [urgency, setUrgency] = useState("normal");
  const [message, setMessage] = useState("");
  const [emailErrors, setEmailErrors] = useState([]);
  const [phoneErrors, setPhoneErrors] = useState([]);
  const [isLoading,setIsLoading] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\+?[0-9]{10,15}$/;



  const isValidForm = () => {
    if (sendTo !== "sms") {
      for (let email of emails) {
        if (!emailRegex.test(email)) return false;
      }
    }
    if (sendTo !== "email") {
      for (let phone of phones) {
        if (!phoneRegex.test(phone)) return false;
      }
    }
    if (!message.trim()) return false;
    return true;
  };

const formatPhoneNumber = (phone) => {
  if (!phone) return "";
  return phone.startsWith("0") ? phone.replace(/^0/, "+234") : phone;
};

const handleSubmit = (e) => {
  e.preventDefault();

  // Validate inputs
  const emailValid = emails.map((email) => emailRegex.test(email));
  const phoneValid = phones.map((phone) => phoneRegex.test(phone));
  setEmailErrors(emailValid.map((v) => !v));
  setPhoneErrors(phoneValid.map((v) => !v));

  const hasEmailError = sendTo !== "sms" && emailValid.includes(false);
  const hasPhoneError = sendTo !== "email" && phoneValid.includes(false);

  if (hasEmailError || hasPhoneError || !message.trim()) {
    alert("❌ Please fix invalid fields before submitting!");
    return;
  }

  // 🔥 Format phone numbers here
  const formattedPhones = phones.map(formatPhoneNumber);

  const payload = {
    emails: sendTo !== "sms" ? emails : [],
    phones: sendTo !== "email" ? formattedPhones : [],
    urgency,
    message,
    sendTo,
  };

  console.log("✅ Payload ready:", payload);
  setIsLoading(true)

  postData("/messages/send", payload)
  .then((res) => {
    console.log("✅ Message sent:", res.data);
    setIsLoading(false)
    alert(res.data.message||"📩 Message sent successfully!");
  })
  .catch((err) => {
    setIsLoading(false)
    console.error("❌ Error:", err);
    alert("Failed to send message!");
  });
};

  const updateEmails = (index, value) => {
    const newEmails = [...emails];
    newEmails[index] = value;
    setEmails(newEmails);

    const newErrors = [...emailErrors];
    newErrors[index] = !emailRegex.test(value);
    setEmailErrors(newErrors);
  };

  const updatePhones = (index, value) => {
    const newPhones = [...phones];
    newPhones[index] = value;
    setPhones(newPhones);

    const newErrors = [...phoneErrors];
    newErrors[index] = !phoneRegex.test(value);
    setPhoneErrors(newErrors);
  };

  const addEmailField = () => setEmails([...emails, ""]);
  const addPhoneField = () => setPhones([...phones, ""]);

  const removeEmailField = (index) => {
    const updated = emails.filter((_, i) => i !== index);
    setEmails(updated.length ? updated : [""]);
  };

  const removePhoneField = (index) => {
    const updated = phones.filter((_, i) => i !== index);
    setPhones(updated.length ? updated : [""]);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4">
      <div className="max-w-7xl w-full bg-white shadow-lg rounded-xl p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">
          📨 Send Message
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* LEFT SIDE - Info Section */}
            <div className="space-y-6">
              {/* Send Method */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Send via
                </label>
                <div className="flex gap-4">
                  {["email", "sms", "both"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSendTo(type)}
                      className={`px-4 py-2 rounded-full text-sm border ${
                        sendTo === type
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-white border-gray-300 text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {type.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Emails */}
              {sendTo !== "sms" && (
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Recipient Emails
                  </label>
                  {emails.map((email, idx) => (
                    <div key={idx} className="flex items-center gap-2 mb-2">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => updateEmails(idx, e.target.value)}
                        placeholder="example@example.com"
                        className="flex-1 px-3 py-2 border rounded-md"
                        required
                      />
                      {emailErrors[idx] && (
                        <span className="text-red-500 text-xs">
                          ❌ Invalid email format
                        </span>
                      )}

                      {emails.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeEmailField(idx)}
                          className="text-red-500 font-bold text-xl"
                        >
                          &times;
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addEmailField}
                    className="text-blue-600 text-sm mt-1"
                  >
                    + Add another email
                  </button>
                </div>
              )}

              {/* Phone Numbers */}
              {sendTo !== "email" && (
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Phone Numbers
                  </label>
                  {phones.map((phone, idx) => (
                    <div key={idx} className="flex items-center gap-2 mb-2">
                      <input
                        type="tel"
                        value={phones[idx]}
                        onChange={(e) => updatePhones(idx, e.target.value)}
                        maxLength={11}
                        placeholder="Enter phone number"
                        className="border rounded p-2 w-full"
                      />

                      {phoneErrors[idx] && (
                        <span className="text-red-500 text-xs">
                          ❌ Invalid phone number format
                        </span>
                      )}

                      {phones.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removePhoneField(idx)}
                          className="text-red-500 font-bold text-xl"
                        >
                          &times;
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addPhoneField}
                    className="text-blue-600 text-sm mt-1"
                  >
                    + Add another phone number
                  </button>
                </div>
              )}

              {/* Urgency */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Urgency
                </label>
                <select
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md"
                >
                  <option value="normal">Normal</option>
                  <option value="important">Important</option>
                </select>
              </div>
            </div>

            {/* RIGHT SIDE - Message Section */}
            <div className="flex flex-col h-full">
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="flex-1 p-4 border rounded-md resize-none h-[400px] text-sm"
                placeholder="Write your full message here..."
              ></textarea>
            </div>
          </div>

          <div className="mt-8 text-right">
            <button
              type="submit"
              disabled={isLoading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Sending Message...
                </div>
              ) : (
                "Send Message"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
