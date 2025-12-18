const db = require('../models');
const Department = db.Department;

exports.createDepartment = async (req, res) => {
  try {
    const department = await Department.create(req.body);
    res.json({ message: 'Department created successfully', data: department });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const department = await Department.findByPk(id);
    if (!department) return res.status(404).json({ error: 'Department not found' });

    await department.update(req.body);
    res.json({ message: 'Department updated successfully', data: department });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllDepartments = async (req, res) => {
  try {
    const departments = await Department.findAll();
    res.json({ data: departments });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
