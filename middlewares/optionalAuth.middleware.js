import jwt from "jsonwebtoken";
import User from "../models/user.model.js"; 

const optionalAuth = async (req, res, next) => {
  try {
    let token;

    // Check if the Authorization header exists and starts with "Bearer"
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      // Get the token from the header (e.g., "Bearer <token>")
      token = req.headers.authorization.split(" ")[1];

      // Verify the token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find the user by the ID from the token and attach it to the request
      // We exclude the password from being attached
      req.user = await User.findById(decoded.id).select("-password");
    }
  } catch (error) {
    // If the token is invalid or expired, we do nothing and just proceed.
    // The req.user will remain undefined, and the user will be treated as a guest.
    console.error("Optional auth error (token might be invalid):", error.message);
  }
  
  // Always proceed to the next middleware or controller,
  // whether a user was found or not.
  next();
};

export default optionalAuth;