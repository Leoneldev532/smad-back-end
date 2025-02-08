const express = require('express');
const router = express.Router();
const validateRequest = require('../middlewares/email.middleware');
const emailControllers = require('../controllers/email.controllers');

// Route pour sauvegarder un email avec private_key et project_id en tant que paramètres de requête
router.post('/save', validateRequest, emailControllers.saveEmail);

// Route pour mettre à jour un email
router.put('/update/:id', validateRequest,emailControllers.updateEmail);

// Route pour supprimer un email
router.delete('/delete/:id', validateRequest, emailControllers.deleteEmail);


module.exports = router;
