// backend/src/modules/students/students-schema.js
const { z } = require('zod');

const StudentFields = {
  name: z.string().min(1, 'Full Name is required').optional(),
  gender: z.enum(['Male', 'Female', 'Other']).optional(),
  phone: z
    .string()
    .regex(/^[0-9]{10,15}$/, 'Phone must contain only digits (10–15 digits)')
    .optional(),
  email: z.string().email('Valid email is required').optional(),
  class: z.string().min(1, 'Class is required').optional(),
  section: z.string().optional(),
  roll: z.union([z.string(), z.number()]).optional(),
  currentAddress: z.string().optional(),
  permanentAddress: z.string().optional(),
  fatherName: z.string().optional(),
  fatherPhone: z
    .string()
    .regex(/^[0-9]{10,15}$/, 'Phone must contain only digits (10–15 digits)')
    .optional(),
  motherName: z.string().optional(),
  motherPhone: z
    .string()
    .regex(/^[0-9]{10,15}$/, 'Phone must contain only digits (10–15 digits)')
    .optional(),
  guardianName: z.string().min(1, 'Guardian Name is required').optional(),
  guardianPhone: z
    .string()
    .regex(/^[0-9]{10,15}$/, 'Phone must contain only digits (10–15 digits)')
    .optional(),
  relationOfGuardian: z.string().optional(),
  systemAccess: z.boolean().optional(),
  dob: z
    .string()
    .optional()
    .refine((v) => !v || !Number.isNaN(new Date(v).getTime()), {
      message: 'Invalid dob',
    }),
  admissionDate: z
    .string()
    .optional()
    .refine((v) => !v || !Number.isNaN(new Date(v).getTime()), {
      message: 'Invalid admissionDate',
    }),
};

// Base schema for student
const BaseStudent = z.object(StudentFields);

// Schema for creating a new student with required fields
const CreateStudentSchema = z.object({
  body: BaseStudent.required({
    name: true,
    gender: true,
    phone: true,
    email: true,
    class: true,
    roll: true,
    currentAddress: true,
    permanentAddress: true,
    fatherName: true,
    guardianName: true,
    guardianPhone: true,
    relationOfGuardian: true,
    dob: true,
    admissionDate: true,
  }),
});

// Extends Base student for partial update
const UpdateStudentSchema = z.object({
  body: BaseStudent.partial(),
});

const SetStatusSchema = z.object({
  body: z.object({
    status: z.boolean(),
  }),
});

const GetAllStudentsSchema = z.object({
  query: z.object({
    name: z.string().optional(),
    className: z.string().optional(),
    section: z.string().optional(),
    roll: z.string().optional(),
    page: z.coerce
      .number()
      .int()
      .min(1, 'Page number must be at least 1')
      .default(1)
      .optional(),

    limit: z.coerce
      .number()
      .int()
      .min(1, 'Limit must be at least 1')
      .max(50, 'Limit cannot exceed 50')
      .default(10)
      .optional(),
  }),
});

module.exports = {
  CreateStudentSchema,
  UpdateStudentSchema,
  SetStatusSchema,
  GetAllStudentsSchema,
};
