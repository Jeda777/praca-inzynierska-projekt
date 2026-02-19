import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { QuizEntity } from './quiz.entity';
import { UserEntity } from './user.entity';
import { UserAnswerEntity } from './user-answer.entity';

@Entity('user_results')
export class UserResultEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'points', type: 'int', nullable: true })
  points: number | null;

  @Column({ name: 'quiz_id' })
  quizId: number;

  @Column({ name: 'user_id' })
  userId: number;

  @ManyToOne(() => QuizEntity, (quiz) => quiz.results)
  @JoinColumn({ name: 'quiz_id' })
  quiz: QuizEntity;

  @ManyToOne(() => UserEntity, (user) => user.results)
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @OneToMany(() => UserAnswerEntity, (answer) => answer.result, {
    cascade: true,
  })
  userAnswers: UserAnswerEntity[];
}
