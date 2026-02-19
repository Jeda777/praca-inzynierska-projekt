import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { QuizEntity } from './quiz.entity';
import { UserAnswerEntity } from './user-answer.entity';
import { UserResultEntity } from './user-result.entity';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({
    name: 'refresh_token',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  refreshToken: string | null;

  @OneToMany(() => QuizEntity, (quiz) => quiz.owner, { cascade: true })
  quizzes: QuizEntity[];

  @OneToMany(() => UserResultEntity, (result) => result.user)
  results: UserResultEntity[];
}
