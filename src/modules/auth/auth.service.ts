import { AppError } from '../../shared/error/app.error'

export class AuthService {
  check(username: string, password: string): string {
    if (username === 'admin' && password === 'password123' ) {
      return 'tn_jO8H/bv-B6)VRLqdC-Y[Gye#/+4h")*fQ(QkTuE.+;L]+~qi`K8aX"yQ#c;H'
    }

    throw new AppError('Invalid credentials', 401);
  }
}