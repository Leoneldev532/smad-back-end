
const express = require('express');
const router = express.Router();
const userControllers = require("../controllers/user.controller")
// Route pour récupérer tous les projets d'un utilisateur
router.get('/user-projects', userControllers.getUserProjects);

// Route pour récupérer tous les emails d'un projet
router.get('/project-emails/:project_id', userControllers.getProjectEmails);


module.exports = router;
