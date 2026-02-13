const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const allowRoles = require('../middleware/roleMiddleware');
const { fileCase, acceptCase } = require('../controllers/caseController');

// Client files a case
router.post(
    '/',
    authMiddleware,
    allowRoles('Client'),
    fileCase
);

// Lawyer accepts a case
router.patch(
    '/accept/:caseId',
    authMiddleware,
    allowRoles('Lawyer'),
    acceptCase
);

module.exports = router;

