import { Request, Response } from 'express';
import { AuthService } from './auth.service';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  login(req: Request, res: Response) {
    const { username, password } = req.body
    const token = this.authService.check(username, password);

    return res.json({ token: token }).status(200).end();
  }
}