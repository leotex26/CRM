// routes/user.routes.js
const router = require("express").Router();
const controller = require("../controllers/user.controller");
const authMiddleware = require("../middlewares/auth.middleware"); // si besoin pour sécuriser

// Créer un utilisateur (registration admin ou user)
router.post("/", controller.create);

// Récupérer tous les utilisateurs
router.get("/", authMiddleware, controller.getAll);

// Récupérer un utilisateur par ID
router.get("/:id", authMiddleware, controller.getById);

// Mettre à jour un utilisateur
router.put("/:id", authMiddleware, controller.update);

// Supprimer un utilisateur
router.delete("/:id", authMiddleware, controller.delete);

module.exports = router;
