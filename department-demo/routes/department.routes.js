const express = require('express');
const router = express.Router();
const departmentController = require('../controllers/department.controller'); // <- this is important

router.post('/', departmentController.createDepartment);
router.put('/:id', departmentController.updateDepartment);
router.get('/', departmentController.getAllDepartments);

module.exports = router;
