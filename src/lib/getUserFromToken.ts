import jwt from "jsonwebtoken";

export function getUserIdFromToken(authHeader: string | null) {
  if (!authHeader) return null;

  const token = authHeader.replace("Bearer ", "");

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as { userId: string };

    return decoded.userId;
  } catch (error) {
    console.error("JWT verify failed:", error);
    return null;
  }
}