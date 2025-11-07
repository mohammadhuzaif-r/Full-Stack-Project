const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');

router.get('/me', authenticate, userController.getMe);
router.put('/me', authenticate, userController.updateMe);

router.get('/', authenticate, authorizeRoles('admin'), userController.getAllUsers);
router.get('/:id', authenticate, authorizeRoles('admin'), userController.getUserById);
router.put('/:id', authenticate, authorizeRoles('admin'), userController.updateUserById);
router.delete('/:id', authenticate, authorizeRoles('admin'), userController.deleteUserById);

module.exports = router;
