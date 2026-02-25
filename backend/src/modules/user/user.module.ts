import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity, UserResultEntity } from 'src/common/database/entities';
import {
  UserRepository,
  UserResultRepository,
} from 'src/common/database/repositories';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { LoginAttemptsService } from './login-attempts.service';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity, UserResultEntity])],
  controllers: [UserController],
  providers: [
    UserRepository,
    UserService,
    UserResultRepository,
    LoginAttemptsService,
  ],
})
export class UserModule {}
