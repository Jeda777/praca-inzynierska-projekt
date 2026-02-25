import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { QuestionEntity } from './question.entity';
import { QuizShareEntity } from './quiz-share.entity';
import { UserEntity } from './user.entity';
import { UserResultEntity } from './user-result.entity';

@Entity('quizzes')
export class QuizEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ type: 'varchar', nullable: true })
  description: string | null;

  @Column({ name: 'is_public' })
  isPublic: boolean;

  @Column({ name: 'default_time_per_question' })
  defaultTimePerQuestion: number;

  @Column({ name: 'finish_count', default: 0 })
  finishCount: number;

  @Column({ name: 'max_points' })
  maxPoints: number;

  @Column({ name: 'owner_id' })
  ownerId: number;

  @ManyToOne(() => UserEntity, (user) => user.quizzes, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'owner_id' })
  owner: UserEntity;

  @OneToMany(() => QuestionEntity, (question) => question.quiz, {
    cascade: true,
  })
  questions: QuestionEntity[];

  @OneToMany(() => QuizShareEntity, (share) => share.quiz, {
    cascade: true,
  })
  shares: QuizShareEntity[];

  @OneToMany(() => UserResultEntity, (result) => result.quiz)
  results: UserResultEntity[];
}
