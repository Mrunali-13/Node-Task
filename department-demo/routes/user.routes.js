const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { verifyToken, allowRoles } = require('../middleware/auth');

router.get('/', verifyToken, allowRoles('admin','superadmin'), userController.getAllUsers);
router.get('/:id', verifyToken, allowRoles('user','admin','superadmin'), userController.getUserById);
router.delete('/:id', verifyToken, allowRoles('superadmin'), userController.deleteUser);

module.exports = router;
