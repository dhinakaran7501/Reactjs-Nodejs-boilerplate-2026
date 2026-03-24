// import { Request, Response } from 'express';
// import { registerService, loginService } from '../services/auth.services';
// import { asyncHandler } from '../utils/asyncHandler';

// export const registerController = asyncHandler(
//   async (req: Request, res: Response) => {
//     const user = await registerService(req.body);
//     res.status(201).json({
//       status: 'success',
//       data: user,
//     });
//   },
// );

// export const loginController = asyncHandler(
//   async (req: Request, res: Response) => {
//     const { user, token } = await loginService(req.body);
//     res.status(200).json({
//       status: 'success',
//       message: 'Login successful',
//       data: { user, token },
//     });
//   },
// );
