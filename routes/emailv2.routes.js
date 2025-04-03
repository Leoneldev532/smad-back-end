const express = require('express');
const router = express.Router();
const validateRequest = require('../middlewares/email.middleware');
const emailControllers = require('../controllers/email.controllersv2');

// Route pour sauvegarder un email avec private_key et project_id en tant que paramètres de requête
router.post('/save', validateRequest, emailControllers.saveEmail);



module.exports = router;
