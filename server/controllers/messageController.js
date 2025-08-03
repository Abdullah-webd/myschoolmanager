import axios from "axios";
import { v4 as uuidv4 } from "uuid";
import sendEmail from "../utils/sendEmail.js";

export const sendBulkMessage = async (req, res) => {
  const { emails = [], phones = [], sendTo, urgency, message } = req.body;

  const validEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const validPhoneRegex = /^\+?234[0-9]{10}$/;

  console.log("🔍 Incoming Request Body:", req.body);

  let emailSuccess = false;
  let smsSuccess = false;

  try {
    // ✅ Validate Emails
    if (sendTo !== "sms") {
      for (const email of emails) {
        if (!validEmailRegex.test(email)) {
          console.warn(`❌ Invalid Email Detected: ${email}`);
          return res.status(400).json({ message: `Invalid email: ${email}` });
        }
      }
    }

    // ✅ Validate Phones
    let formattedPhones = [];
    if (sendTo !== "email") {
      for (const phone of phones) {
        if (!validPhoneRegex.test(phone)) {
          console.warn(`❌ Invalid Phone Detected: ${phone}`);
          return res.status(400).json({ message: `Invalid phone: ${phone}` });
        }
        const formatted = phone.startsWith("0") ? phone.replace(/^0/, "234") : phone;
        formattedPhones.push(formatted);
      }
    }

    // 📧 Try to Send Emails
    if (sendTo !== "sms" && emails.length > 0) {
      try {
        console.log("📤 Sending Emails to:", emails);
        await sendEmail(
          emails,
          urgency === "important" ? `🔴 IMPORTANT: Message from School` : "Message from School",
          `<p>${message}</p>`
        );
        console.log("✅ Emails sent successfully");
        emailSuccess = true;
      } catch (emailErr) {
        console.error("❌ Error sending email:", emailErr.message || emailErr);
      }
    }

    // 📲 Try to Send SMS
    if (sendTo !== "email" && formattedPhones.length > 0) {
      try {
        const smsPayload = {
          Sender: 'webmaster' || "Smarthive",
          recipients: formattedPhones.join(","),
          msg: message,
          type: 1,
          route: "MKT",
          ext_ref: uuidv4(),
        };

        console.log("📤 Sending SMS with payload:", smsPayload);

        const smsRes = await axios.post(
          "https://api.smarthivesms.com/api/sms/send/multi",
          smsPayload,
          {
            headers: {
              "X-api-key": "SMTPUBK_f202bc7032d842bfbcf88df02605efe1",
              "Content-Type": "application/json",
            },
          }
        );

        console.log("✅ SMS sent successfully, response:", smsRes.data);
        smsSuccess = true;
      } catch (smsErr) {
        console.error("❌ Error sending SMS:", smsErr.response?.data || smsErr.message);
      }
    }

    // 🎯 Handle final response
    if (emailSuccess && smsSuccess) {
      return res.status(200).json({ message: "✅ Email and SMS sent successfully!" });
    } else if (emailSuccess && !smsSuccess) {
      return res.status(207).json({ message: "✅ Email sent, but ❌ SMS failed." });
    } else if (!emailSuccess && smsSuccess) {
      return res.status(207).json({ message: "✅ SMS sent, but ❌ Email failed." });
    } else {
      return res.status(500).json({ message: "❌ Both Email and SMS failed to send." });
    }

  } catch (err) {
    console.error("🔥 General Error in sendBulkMessage:", err.message || err);
    res.status(500).json({ message: "❌ Unexpected error", error: err.message });
  }
};
