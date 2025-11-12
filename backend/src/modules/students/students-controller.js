const asyncHandler = require('express-async-handler');
const {
  getAllStudents,
  addNewStudent,
  getStudentDetail,
  setStudentStatus,
  updateStudent,
  deleteStudent,
} = require('./students-service');

const handleGetAllStudents = asyncHandler(async (req, res) => {
  const payload = req.query;
  const students = await getAllStudents(payload);
  res.status(200).json({ success: true, data: students });
});

const handleAddStudent = asyncHandler(async (req, res) => {
  const payload = req.body;
  const result = await addNewStudent(payload);
  res.status(201).json({ success: true, ...result });
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const payload = { ...req.body, userId: parseInt(id, 10) };
  const result = await updateStudent(payload);
  res.status(200).json({ success: true, ...result });
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const student = await getStudentDetail(id);
  res.status(200).json({ success: true, data: student });
});

const handleStudentStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const reviewerId = req.user.id; // privileged user id who is changing status
  const result = await setStudentStatus({
    userId: parseInt(id, 10),
    reviewerId,
    status,
  });
  res.status(200).json({ success: true, ...result });
});

const handleDeleteStudent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const result = await deleteStudent(parseInt(id, 10));
  res.status(200).json({ success: true, ...result });
});

module.exports = {
  handleGetAllStudents,
  handleGetStudentDetail,
  handleAddStudent,
  handleStudentStatus,
  handleUpdateStudent,
  handleDeleteStudent,
};
