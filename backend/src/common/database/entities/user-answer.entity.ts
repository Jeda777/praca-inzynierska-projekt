import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { UserEntity } from './user.entity';
import { AnswerEntity } from './answer.entity';
import { QuestionEntity } from './question.entity';
import { UserResultEntity } from './user-result.entity';

@Entity('user_answers')
export class UserAnswerEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'answer_id' })
  answerId: number;

  @ManyToOne(() => AnswerEntity, (answer) => answer.userAnswers, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'answer_id' })
  answer: AnswerEntity;

  @Column({ name: 'question_id' })
  questionId: number;

  @ManyToOne(() => QuestionEntity, (question) => question.userAnswers, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'question_id' })
  question: QuestionEntity;

  @Column({ name: 'result_id' })
  resultId: number;

  @ManyToOne(() => UserResultEntity, (result) => result.userAnswers, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'result_id' })
  result: UserResultEntity;
}
