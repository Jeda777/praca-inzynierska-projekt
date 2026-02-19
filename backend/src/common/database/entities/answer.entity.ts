import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { QuestionEntity } from './question.entity';
import { UserAnswerEntity } from './user-answer.entity';

@Entity('answers')
export class AnswerEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'tinyint', unsigned: true })
  number: number;

  @Column()
  content: string;

  @Column({ name: 'is_correct' })
  isCorrect: boolean;

  @Column({ name: 'question_id' })
  questionId: number;

  @ManyToOne(() => QuestionEntity, (question) => question.answers, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'question_id' })
  question: QuestionEntity;

  @OneToMany(() => UserAnswerEntity, (userAnswer) => userAnswer.answer)
  userAnswers: UserAnswerEntity[];
}
