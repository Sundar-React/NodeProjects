import Jwt from "jsonwebtoken";

const jwtAuthMiddleware = (req, res, next) => {
  const authorization = req.headers.authorization;
  if (!authorization) return res.status(401).json({ error: "Token not found" });
  const token = req.headers.authorization.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  try {
    const decode = Jwt.verify(token, process.env.JWT_SECRET);
    req.user = decode;
    console.log(decode);
    next();
  } catch (err) {
    console.log(err);
    res.status(401).json({ error: "Invalid token" });
  }
};

const generateToken = (userData) => Jwt.sign(userData, process.env.JWT_SECRET);

export { jwtAuthMiddleware, generateToken };
