import { verifyToken } from "../utils/jwt.js";

export default function authMiddleware(req, res, next) {
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = verifyToken(token);
    // Normalize for consistency
    req.user = {
      ...decoded,
      id: decoded.id || decoded._id, 
    };
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
}
