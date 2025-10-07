import axios from 'axios';
import dotenv from "dotenv";

dotenv.config();

// Load Neodove credentials from .env file
const {
    NEODOVE_USER,
    NEODOVE_PASSWORD,
    NEODOVE_SENDERID,
    NEODOVE_ENTITYID,
    NEODOVE_TEMPID
} = process.env;

// Check if all required environment variables are present
if (!NEODOVE_USER || !NEODOVE_PASSWORD || !NEODOVE_SENDERID || !NEODOVE_ENTITYID || !NEODOVE_TEMPID) {
    console.error("❌ Neodove SMS environment variables are missing! Check your .env file.");
}

/**
 * Sends an SMS using the Neodove API.
 * @param {string} to - The recipient's phone number (e.g., +9199XXXXXX67).
 * @param {string} otpCode - The OTP code to be sent.
 * @returns {Promise<boolean>} - True if SMS was sent successfully, false otherwise.
 */
export const sendSMS = async (to, otpCode) => {
    try {
        const message = `${otpCode} is the OTP to validate your phone number with the BroomBoom Cabs App. Please do not share the OTP with anyone, BroomBoom Cabs Thanks.`;
        const encodedMessage = encodeURIComponent(message);
        
        const url = `http://message.neodove.com/sendsms.jsp?user=${NEODOVE_USER}&password=${NEODOVE_PASSWORD}&senderid=${NEODOVE_SENDERID}&mobiles=${to}&sms=${encodedMessage}&tempid=${NEODOVE_TEMPID}&entityid=${NEODOVE_ENTITYID}`;

        const response = await axios.get(url);
        
        console.log("📩 Neodove SMS Sent Response:", response.data);

        // Check for a success indicator in the response from Neodove
        // This might need adjustment based on their actual success message.
        if (response.data && !response.data.toLowerCase().includes("error")) {
            return true;
        } else {
            console.error("❌ Neodove API indicated a failure:", response.data);
            return false;
        }

    } catch (error) {
        console.error("❌ Error sending SMS via Neodove:", error.message);
        return false;
    }
};