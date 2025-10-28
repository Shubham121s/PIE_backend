import mongoose from "mongoose";

const locationSchema = new mongoose.Schema(
  {
    address: { 
        type: String, 
        required: true 
    },
    lat: Number,
    lng: Number,
    type: { 
      type: String, 
      enum: ["city", "airport", "station"], 
      default: "city" 
    }
  },
  { timestamps: true }
);

export default mongoose.model("Location", locationSchema);