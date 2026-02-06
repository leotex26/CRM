// routes/interaction.routes.js
const router = require("express").Router();
const controller = require("../controllers/interaction.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// Créer une interaction (protégé)
router.post("/", authMiddleware, controller.create);

// Récupérer toutes les interactions
router.get("/", authMiddleware, controller.getAll);

// Récupérer une interaction par ID
router.get("/:id", authMiddleware, controller.getById);

// Récupérer toutes les interactions d’un contact
router.get("/contact/:contactId", authMiddleware, controller.getByContact);

// Mettre à jour une interaction
router.put("/:id", authMiddleware, controller.update);

// Supprimer une interaction
router.delete("/:id", authMiddleware, controller.delete);

module.exports = router;
