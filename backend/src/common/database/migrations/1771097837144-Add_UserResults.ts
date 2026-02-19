import { MigrationInterface, QueryRunner } from 'typeorm';

export class Add_UserResults1771097837144 implements MigrationInterface {
  name = 'Add_UserResults1771097837144';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`user_results\` (\`id\` int NOT NULL AUTO_INCREMENT, \`points\` int NOT NULL, \`quiz_id\` int NULL, \`user_id\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `ALTER TABLE \`quizzes\` ADD \`max_points\` int NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_results\` ADD CONSTRAINT \`FK_e2f4f36520e9353f0c5f1649f47\` FOREIGN KEY (\`quiz_id\`) REFERENCES \`quizzes\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_results\` ADD CONSTRAINT \`FK_3284030438a9ab002daeb9dd78b\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`user_results\` DROP FOREIGN KEY \`FK_3284030438a9ab002daeb9dd78b\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_results\` DROP FOREIGN KEY \`FK_e2f4f36520e9353f0c5f1649f47\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`quizzes\` DROP COLUMN \`max_points\``,
    );
    await queryRunner.query(`DROP TABLE \`user_results\``);
  }
}
