const authService = require("../services/auth.service");

/**
 * Login utilisateur
 */
exports.login = async (req, res) => {
  try {
    const token = await authService.login(
      req.body.email,
      req.body.motDePasse
    );
    res.json(token);
  } catch (e) {
    res.status(401).json({ message: e.message });
  }
};

/**
 * Register utilisateur + login automatique
 */
exports.register = async (req, res) => {
  try {
    const { nom, prenom, email, motDePasse } = req.body;
    const token = await authService.register({ nom, prenom, email, motDePasse, role:"COMMERCIAL" });
    res.status(201).json(token); // renvoie directement le token
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};
