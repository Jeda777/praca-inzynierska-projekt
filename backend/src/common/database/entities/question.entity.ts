import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { QuestionType } from '../enums/question-type.enum';
import { AnswerEntity } from './answer.entity';
import { QuizEntity } from './quiz.entity';
import { UserAnswerEntity } from './user-answer.entity';

@Entity('questions')
export class QuestionEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'tinyint', unsigned: true })
  number: number;

  @Column()
  content: string;

  @Column({ nullable: true, type: 'smallint', unsigned: true })
  time: number | null;

  @Column({ type: 'tinyint', unsigned: true })
  points: number;

  @Column({ type: 'enum', enum: QuestionType })
  type: QuestionType;

  @Column({ name: 'quiz_id' })
  quizId: number;

  @ManyToOne(() => QuizEntity, (quiz) => quiz.questions, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'quiz_id' })
  quiz: QuizEntity;

  @OneToMany(() => AnswerEntity, (answer) => answer.question, {
    cascade: true,
  })
  answers: AnswerEntity[];

  @OneToMany(() => UserAnswerEntity, (userAnswer) => userAnswer.question)
  userAnswers: UserAnswerEntity[];
}
