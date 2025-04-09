const express = require('express');
const router = express.Router();
const validateRequest = require('../middlewares/map.middleware');
const mapControllers = require('../controllers/map.controllers');

router.post('/save', validateRequest, mapControllers.saveMapLink);
router.get('/', validateRequest, mapControllers.getMapLink);

module.exports = router;
