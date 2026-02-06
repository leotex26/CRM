// routes/contact.routes.js
const router = require("express").Router();
const controller = require("../controllers/contact.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// Crée un contact (protégé)
router.post("/", authMiddleware, controller.create);

// Récupère tous les contacts (publique ou admin)
router.get("/", authMiddleware, controller.getAll);

// Récupère un contact par ID (protégé)
router.get("/:id", authMiddleware, controller.getOne);

// Met à jour un contact
router.put("/:id", authMiddleware, controller.update);

// Supprime un contact
router.delete("/:id", authMiddleware, controller.delete);

module.exports = router;
