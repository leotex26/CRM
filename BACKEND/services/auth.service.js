const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userRepo = require("../repositories/user.repository");

const SECRET = "SECRET_KEY";

/**
 * Login utilisateur
 */
exports.login = async (email, motDePasse) => {
  const user = await userRepo.findByEmail(email);
  if (!user) throw new Error("Utilisateur inconnu");

  const match = await bcrypt.compare(motDePasse, user.motDePasse);
  if (!match) throw new Error("Mot de passe invalide");

  const token = jwt.sign(
  { id: user.id, prenom: user.prenom, nom: user.nom, role: user.role },
  SECRET,
  { expiresIn: "24h" }
  );

  return { token };
};

/**
 * Register utilisateur et retourne directement le token
 */
exports.register = async ({ nom, prenom, email, motDePasse, role }) => {
  const existing = await userRepo.findByEmail(email);
  if (existing) throw new Error("Email déjà utilisé");

  const hashedPassword = await bcrypt.hash(motDePasse, 10);

  const newUser = await userRepo.create({
    nom,
    prenom,
    email,
    motDePasse: hashedPassword,
    role
  });

  const token = jwt.sign(
    { id: user.id, prenom: user.prenom, nom: user.nom, role: user.role },
    SECRET,
    { expiresIn: "24h" }
  );

  return { token };
};
