
import { Injectable, CanActivate, ExecutionContext, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  private readonly logger = new Logger(AuthGuard.name);

  constructor(private readonly jwtService: JwtService) {}

  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    console.log('Request ->', request.headers)
    return await this.validateRequest(request);
  }

  async validateRequest(request: any) {
    const [type, token] = request?.headers?.authorization?.split(' ') || [];

    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException('Invalid or empty token');
    }
    
    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: process.env.JWT_SECRET,
      });
      console.log('jwt payload ->', payload)
      request.user = payload;
    } catch(error: any) {
      throw new UnauthorizedException('Invalid or empty token');
    }
    return true;
  }
}
