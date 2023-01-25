import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as passport from 'passport';
const pg = require('pg');
const expressSession = require('express-session');
const pgSession = require('connect-pg-simple')(expressSession);
import * as bodyParser from 'body-parser';

import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const pgPool = new pg.Pool({
    host: process.env.TYPEORM_HOST || '0.0.0.0',
    port: 5432,
    user: process.env.TYPEORM_USERNAME,
    password: process.env.TYPEORM_PASSWORD,
    database: process.env.TYPEORM_DB || 'mayak',
  });
  const app = await NestFactory.create(AppModule);
  app.use(bodyParser.json({ limit: '30mb' }));
  app.use(bodyParser.urlencoded({ limit: '30mb', extended: true }));
  app.use(
      expressSession({
        resave: false,
        store: new pgSession({ pool: pgPool, tableName: 'session' }),
        cookie: { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: false },
        secret: 'valeryAboba',
        saveUninitialized: false,
      }),
  );

  app.use(passport.initialize());
  app.use(passport.session());
  app.setGlobalPrefix('api')
  app.enableCors();




  const config = new DocumentBuilder()
  .setTitle('Median')
  .setDescription('The Median API description')
  .setVersion('0.1')
  .build();

//@ts-ignore
const document = SwaggerModule.createDocument(app, config);
//@ts-ignore
SwaggerModule.setup('swagger-api-data', app, document);
  await app.listen(3000);
}
bootstrap();

