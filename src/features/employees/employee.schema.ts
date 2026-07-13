import { z } from 'zod'

export const employeeSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.email('Enter a valid email address'),
  phone: z.string().optional(),
  department: z.string().min(1, 'Department is required'),
  designation: z.string().min(1, 'Designation is required'),
  status: z.enum(['active', 'inactive', 'on_leave']),
  joiningDate: z.string().min(1, 'Joining date is required'),
})
