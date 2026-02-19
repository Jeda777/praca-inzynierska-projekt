import { MigrationInterface, QueryRunner } from 'typeorm';

export class Init1771011251623 implements MigrationInterface {
  name = 'Init1771011251623';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`user_answers\` (\`id\` int NOT NULL AUTO_INCREMENT, \`answer_id\` int NOT NULL, \`question_id\` int NOT NULL, \`user_id\` int NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`answers\` (\`id\` int NOT NULL AUTO_INCREMENT, \`number\` tinyint UNSIGNED NOT NULL, \`content\` varchar(255) NOT NULL, \`is_correct\` tinyint NOT NULL, \`question_id\` int NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`questions\` (\`id\` int NOT NULL AUTO_INCREMENT, \`number\` tinyint UNSIGNED NOT NULL, \`content\` varchar(255) NOT NULL, \`time\` smallint UNSIGNED NULL, \`points\` tinyint UNSIGNED NOT NULL, \`type\` enum ('single_choice', 'multiple_choice', 'true_false') NOT NULL, \`quiz_id\` int NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`quiz_shares\` (\`id\` uuid NOT NULL, \`quiz_id\` int NOT NULL, \`expires_at\` timestamp NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`quizzes\` (\`id\` int NOT NULL AUTO_INCREMENT, \`title\` varchar(255) NOT NULL, \`description\` varchar(255) NOT NULL, \`is_public\` tinyint NOT NULL, \`default_time_per_question\` int NOT NULL, \`finish_count\` int NOT NULL DEFAULT '0', \`owner_id\` int NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`users\` (\`id\` int NOT NULL AUTO_INCREMENT, \`username\` varchar(255) NOT NULL, \`email\` varchar(255) NOT NULL, \`password\` varchar(255) NOT NULL, \`refresh_token\` varchar(255) NULL, UNIQUE INDEX \`IDX_fe0bb3f6520ee0469504521e71\` (\`username\`), UNIQUE INDEX \`IDX_97672ac88f789774dd47f7c8be\` (\`email\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` ADD CONSTRAINT \`FK_1a54b90417d3fc11c44bb2fc840\` FOREIGN KEY (\`answer_id\`) REFERENCES \`answers\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` ADD CONSTRAINT \`FK_87b213aa24272e150243c76d480\` FOREIGN KEY (\`question_id\`) REFERENCES \`questions\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` ADD CONSTRAINT \`FK_291fed93c500c37ce3c90e6bc88\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`answers\` ADD CONSTRAINT \`FK_677120094cf6d3f12df0b9dc5d3\` FOREIGN KEY (\`question_id\`) REFERENCES \`questions\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`questions\` ADD CONSTRAINT \`FK_46b3c125e02f7242662e4ccb307\` FOREIGN KEY (\`quiz_id\`) REFERENCES \`quizzes\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`quiz_shares\` ADD CONSTRAINT \`FK_bf29820eeb78b65c037a7bbd8e6\` FOREIGN KEY (\`quiz_id\`) REFERENCES \`quizzes\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`quizzes\` ADD CONSTRAINT \`FK_008a47b63f04b6bc02d50f03a17\` FOREIGN KEY (\`owner_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`quizzes\` DROP FOREIGN KEY \`FK_008a47b63f04b6bc02d50f03a17\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`quiz_shares\` DROP FOREIGN KEY \`FK_bf29820eeb78b65c037a7bbd8e6\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`questions\` DROP FOREIGN KEY \`FK_46b3c125e02f7242662e4ccb307\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`answers\` DROP FOREIGN KEY \`FK_677120094cf6d3f12df0b9dc5d3\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` DROP FOREIGN KEY \`FK_291fed93c500c37ce3c90e6bc88\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` DROP FOREIGN KEY \`FK_87b213aa24272e150243c76d480\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_answers\` DROP FOREIGN KEY \`FK_1a54b90417d3fc11c44bb2fc840\``,
    );
    await queryRunner.query(
      `DROP INDEX \`IDX_97672ac88f789774dd47f7c8be\` ON \`users\``,
    );
    await queryRunner.query(
      `DROP INDEX \`IDX_fe0bb3f6520ee0469504521e71\` ON \`users\``,
    );
    await queryRunner.query(`DROP TABLE \`users\``);
    await queryRunner.query(`DROP TABLE \`quizzes\``);
    await queryRunner.query(`DROP TABLE \`quiz_shares\``);
    await queryRunner.query(`DROP TABLE \`questions\``);
    await queryRunner.query(`DROP TABLE \`answers\``);
    await queryRunner.query(`DROP TABLE \`user_answers\``);
  }
}
