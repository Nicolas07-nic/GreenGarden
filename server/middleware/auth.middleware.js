import jwt from "jsonwebtoken";

export const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Access denied. No token provided.",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    console.log("AUTH HEADER:", authHeader);
    console.log("TOKEN:", token);
    console.log("TOKEN LENGTH:", token.length);
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    console.log(error.name);
    console.log(error.message);

    return res.status(401).json({
      message: "Invalid or expired token.",
    });
  }
};
