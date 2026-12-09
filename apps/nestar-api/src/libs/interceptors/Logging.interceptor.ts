import { Injectable, NestInterceptor, ExecutionContext, CallHandler, Logger } from '@nestjs/common';
import { GqlContextType, GqlExecutionContext } from '@nestjs/graphql';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
    private readonly logger: Logger = new Logger();


    public intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const recordTime = Date.now();
    const requestType = context.getType<GqlContextType>();

    if(requestType === "http") {
        /* Develop if needed! */
    } else if(requestType === "graphql") {
        /* (1) Print Request */
    const qglContext = GqlExecutionContext.create(context);
    this.logger.log(`${this.stingify(qglContext.getContext().req.body)}`, "REQUEST");

        /* (2) Errors handling via GrapQL */

        /* (3) if no Errors giving response below */
    return next.handle().pipe(
        tap((context) => {
            const responseTime = Date.now() - recordTime;
           this.logger.log(`${this.stingify(context)} - ${responseTime}ms \n\n`, "RESPONSE"); }));
  }
   return next.handle();
    }
    private stingify(context: ExecutionContext): string {
        return JSON.stringify(context).slice(0, 75);
    }
}
