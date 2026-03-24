// import { User } from '@prisma/client';
// import prisma from '../config/db';
// import bcrypt from 'bcryptjs';
// import jwt from 'jsonwebtoken';
// import { z } from 'zod';
// import { registerSchema, loginSchema } from '../schemas/auth.schema';
// import { ConflictError, UnauthorizedError } from '../errors/AppError';

// type RegisterInput = z.infer<typeof registerSchema>;
// type LoginInput = z.infer<typeof loginSchema>;
// type UserWithoutPassword = Omit<User, 'password'>;

// const JWT_SECRET = process.env.JWT_SECRET || 'secret';

// export const registerService = async (
//   data: RegisterInput,
// ): Promise<UserWithoutPassword> => {
//   const existingUser = await prisma.user.findUnique({
//     where: { email: data.email },
//   });
//   if (existingUser) {
//     throw new ConflictError('User already exists');
//   }

//   const hashedPassword = await bcrypt.hash(data.password, 10);
//   const user = await prisma.user.create({
//     data: {
//       email: data.email,
//       password: hashedPassword,
//       name: data.name,
//     },
//   });

//   const { password: _password, ...userWithoutPassword } = user;
//   return userWithoutPassword;
// };

// export const loginService = async (
//   data: LoginInput,
// ): Promise<{ user: UserWithoutPassword; token: string }> => {
//   const user = await prisma.user.findUnique({ where: { email: data.email } });
//   if (!user) {
//     throw new UnauthorizedError('Invalid credentials');
//   }

//   const isPasswordValid = await bcrypt.compare(data.password, user.password);
//   if (!isPasswordValid) {
//     throw new UnauthorizedError('Invalid credentials');
//   }

//   const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1d' });
//   const { password: _password, ...userWithoutPassword } = user;

//   return { user: userWithoutPassword, token };
// };
