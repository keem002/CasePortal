const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const allowRoles = require('../middleware/roleMiddleware');
const { scheduleHearing } = require('../controllers/hearingController');

router.post(
    '/',
    authMiddleware,
    allowRoles('Judge'),
    scheduleHearing
);

module.exports = router;
