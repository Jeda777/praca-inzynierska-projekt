import { MigrationInterface, QueryRunner } from 'typeorm';

export class Connect_UserResults_To_UserAnswers1771266116773 implements MigrationInterface {
  name = 'Connect_UserResults_To_UserAnswers1771266116773';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`user_results\` DROP FOREIGN KEY \`FK_3284030438a9ab002daeb9dd78b\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_results\` DROP FOREIGN KEY \`FK_e2f4f36520e9353f0c5f1649f47\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` DROP FOREIGN KEY \`FK_1a54b90417d3fc11c44bb2fc840\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` DROP FOREIGN KEY \`FK_291fed93c500c37ce3c90e6bc88\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` DROP FOREIGN KEY \`FK_87b213aa24272e150243c76d480\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` CHANGE \`user_id\` \`result_id\` int NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_results\` CHANGE \`points\` \`points\` int NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_results\` CHANGE \`quiz_id\` \`quiz_id\` int NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_results\` CHANGE \`user_id\` \`user_id\` int NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_results\` ADD CONSTRAINT \`FK_c233a79e15a24ee9e2b159ebb63\` FOREIGN KEY (\`quiz_id\`) REFERENCES \`quizzes\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_results\` ADD CONSTRAINT \`FK_3f3ea42b0d412f21d447608a956\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` ADD CONSTRAINT \`FK_0e5dee6483b796c98b894c738f7\` FOREIGN KEY (\`answer_id\`) REFERENCES \`answers\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` ADD CONSTRAINT \`FK_adae59e684b873b084be36c5a7a\` FOREIGN KEY (\`question_id\`) REFERENCES \`questions\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` ADD CONSTRAINT \`FK_bb6244d8b64753388151f2553eb\` FOREIGN KEY (\`result_id\`) REFERENCES \`user_results\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` DROP FOREIGN KEY \`FK_bb6244d8b64753388151f2553eb\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` DROP FOREIGN KEY \`FK_adae59e684b873b084be36c5a7a\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` DROP FOREIGN KEY \`FK_0e5dee6483b796c98b894c738f7\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_results\` DROP FOREIGN KEY \`FK_3f3ea42b0d412f21d447608a956\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_results\` DROP FOREIGN KEY \`FK_c233a79e15a24ee9e2b159ebb63\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_results\` CHANGE \`user_id\` \`user_id\` int NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_results\` CHANGE \`quiz_id\` \`quiz_id\` int NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_results\` CHANGE \`points\` \`points\` int NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` CHANGE \`result_id\` \`user_id\` int NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` ADD CONSTRAINT \`FK_87b213aa24272e150243c76d480\` FOREIGN KEY (\`question_id\`) REFERENCES \`questions\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` ADD CONSTRAINT \`FK_291fed93c500c37ce3c90e6bc88\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` ADD CONSTRAINT \`FK_1a54b90417d3fc11c44bb2fc840\` FOREIGN KEY (\`answer_id\`) REFERENCES \`answers\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_results\` ADD CONSTRAINT \`FK_e2f4f36520e9353f0c5f1649f47\` FOREIGN KEY (\`quiz_id\`) REFERENCES \`quizzes\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_results\` ADD CONSTRAINT \`FK_3284030438a9ab002daeb9dd78b\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
