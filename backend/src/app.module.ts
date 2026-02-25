import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import Joi from 'joi';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './modules/user/user.module';
import path from 'path';
import { JwtGlobalModule } from './common/modules/jwt.module';
import { QuizModule } from './modules/quiz/quiz.module';
import { QuizShareModule } from './modules/quiz-share/quiz-share.module';
import { QuestionModule } from './modules/question/question.module';
import { UserAnswerModule } from './modules/user-answer/user-answer.module';
import { ThrottlerModule } from '@nestjs/throttler';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: (() => {
        switch (process.env.NODE_ENV) {
          case 'production':
          case 'prod':
            return '.env.prod';
          case 'development':
          case 'dev':
            return '.env.dev';
          case 'test':
            return '.env.test';
          default:
            return '.env';
        }
      })(),
      validationSchema: Joi.object({
        DB_HOST: Joi.string().required(),
        DB_PORT: Joi.number().required(),
        DB_USERNAME: Joi.string().required(),
        DB_PASSWORD: Joi.string().required(),
        DB_NAME: Joi.string().required(),
        JWT_ACCESS_SECRET: Joi.string().required(),
        JWT_ACCESS_EXPIRATION: Joi.string().required(),
        JWT_REFRESH_SECRET: Joi.string().required(),
        JWT_REFRESH_EXPIRATION: Joi.string().required(),
      }),
    }),
    TypeOrmModule.forRoot({
      type: 'mariadb',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [
        path.join(__dirname, '/common/database/entities/**/*{.js,.ts}'),
      ],
      migrations: [
        path.join(__dirname, '/common/database/migrations/**/*{.js,.ts}'),
      ],
      migrationsTableName: 'migrations',
      migrationsRun: false,
      synchronize: false,
      logging: process.env.NODE_ENV !== 'production',
      autoLoadEntities: true,
    }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60,
          limit: 100,
        },
      ],
    }),
    // Modules
    JwtGlobalModule,
    UserModule,
    QuizModule,
    QuizShareModule,
    QuestionModule,
    UserAnswerModule,
  ],
  controllers: [],
  providers: [],
  exports: [],
})
export class AppModule {}
