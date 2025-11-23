const express = require('express');
const router = express.Router();
const validateRequest = require('../middlewares/email.middleware');
const emailControllers = require('../controllers/email.controllersv2');

router.post('/save', validateRequest, emailControllers.saveEmail);



module.exports = router;
