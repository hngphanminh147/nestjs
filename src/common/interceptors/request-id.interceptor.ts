import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { CLS_ID, ClsService } from 'nestjs-cls';
import { Observable } from 'rxjs';
import { v4 } from 'uuid';

@Injectable()
export class RequestIdInterceptor implements NestInterceptor {
  constructor(private readonly cls: ClsService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> | Promise<Observable<any>> {
    const requestId = this.extractRequestId(context);

    return this.cls.run(() => {
      this.cls.set(CLS_ID, requestId);
      return next.handle();
    });
  }

  extractRequestId(context: ExecutionContext): string {
    const type = context.getType();
    switch (type) {
      case 'http': {
        const request = context.switchToHttp().getRequest();
        return request.headers['x-request-id']?.toString() || v4();
      }
      case 'rpc': {
        const rpcContext = context.switchToRpc().getContext();
        if (rpcContext?.getType() === 'kafka') {
          const headers = rpcContext.getMessage()?.headers;
          return headers['x-request-id']?.toString() || v4();
        }

        if (rpcContext?.getMap) {
          const headers = rpcContext.getMap();
          return headers['x-request-id']?.toString() || v4();
        }

        return rpcContext?.getId?.() || v4();
      }
      default:
        return v4();
    }
  }
}
