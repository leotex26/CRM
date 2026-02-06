
// middlewares/auth.middleware.js
const jwt = require("jsonwebtoken");
const SECRET = "SECRET_KEY";

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "Token manquant" });

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Token manquant" });

  try {
    const user = jwt.verify(token, SECRET);
    req.user = user; // <-- ici req.user.id sera disponible
    next();
  } catch (err) {
    return res.status(403).json({ message: "Token invalide" });
  }
};

