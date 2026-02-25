import { MigrationInterface, QueryRunner } from 'typeorm';

export class Nullable_Description1772039565960 implements MigrationInterface {
  name = 'Nullable_Description1772039565960';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`quizzes\` CHANGE \`description\` \`description\` varchar(255) NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`quizzes\` CHANGE \`description\` \`description\` varchar(255) NOT NULL`,
    );
  }
}
