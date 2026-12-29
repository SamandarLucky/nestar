import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { LoggingInterceptor } from './libs/interceptors/Logging.interceptor'; //@ts-ignore
import {graphqlUploadExpress} from "graphql-upload";
import * as express from "express";
import { WsAdapter } from '@nestjs/platform-ws';


async function bootstrap() {
  const app = await NestFactory.create(AppModule) // NEST + EXPRESS
  app.useGlobalInterceptors(new LoggingInterceptor());
  app.useGlobalPipes(new ValidationPipe());
  app.enableCors({origin: true, credentials: true});
  app.use(graphqlUploadExpress({maxFileSize: 15000000, maxFiles: 10}));
  app.use("/upload", express.static('./uploads'));
  app.useWebSocketAdapter(new WsAdapter(app)); //socket module uchun zamin yaratdik
  await app.listen(process.env.PORT_API ?? 3000);

}
bootstrap();
