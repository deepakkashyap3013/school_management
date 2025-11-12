const express = require('express');
const router = express.Router();
const { checkApiAccess, isUserAdmin } = require('../../middlewares');
const { validateRequest } = require('../../utils');
const {
  CreateStudentSchema,
  UpdateStudentSchema,
  SetStatusSchema,
  GetAllStudentsSchema,
} = require('./students-schema');
const studentController = require('./students-controller');

// read (list, detail) - require api access
router.get(
  '',
  checkApiAccess,
  validateRequest(GetAllStudentsSchema),
  studentController.handleGetAllStudents
);
router.get('/:id', checkApiAccess, studentController.handleGetStudentDetail);

// write - require admin/privileged role
router.post(
  '',
  checkApiAccess,
  validateRequest(CreateStudentSchema),
  studentController.handleAddStudent
);
router.put(
  '/:id',
  checkApiAccess,
  validateRequest(UpdateStudentSchema),
  studentController.handleUpdateStudent
);
router.post(
  '/:id/status',
  checkApiAccess,
  validateRequest(SetStatusSchema),
  studentController.handleStudentStatus
);
router.delete('/:id', isUserAdmin, studentController.handleDeleteStudent);

module.exports = { studentsRoutes: router };
