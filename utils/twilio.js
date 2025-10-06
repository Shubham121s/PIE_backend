import twilio from "twilio";
import dotenv from "dotenv";

dotenv.config(); // safe: ensures env variables loaded even if imported independently

const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE } = process.env;

if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_PHONE) {
  console.error("❌ Twilio env variables missing. Check .env file!");
}

const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);

export const sendSMS = async (to, message) => {
  try {
    const sms = await client.messages.create({
      body: message,
      from: TWILIO_PHONE,
      to
    });
    console.log("📩 OTP SMS Sent:", sms.sid);
    return true;
  } catch (error) {
    console.error("❌ Error sending SMS:", error.message);
    return false;
  }
};