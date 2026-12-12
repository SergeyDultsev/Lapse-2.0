import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialMigration1797065436066 implements MigrationInterface {
  name = 'InitialMigration1797065436066';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "follow_entity"
            ADD "followerId" uuid
        `);
    await queryRunner.query(`
            ALTER TABLE "follow_entity"
            ADD "followingId" uuid
        `);
    await queryRunner.query(`
            ALTER TABLE "follow_entity"
            ADD CONSTRAINT "FK_97cb93945af35621ff3606cd4d6" FOREIGN KEY ("followerId") REFERENCES "user_entity"("userId") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "follow_entity"
            ADD CONSTRAINT "FK_1c98834a7ecb2a640124090edc8" FOREIGN KEY ("followingId") REFERENCES "user_entity"("userId") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "follow_entity" DROP CONSTRAINT "FK_1c98834a7ecb2a640124090edc8"
        `);
    await queryRunner.query(`
            ALTER TABLE "follow_entity" DROP CONSTRAINT "FK_97cb93945af35621ff3606cd4d6"
        `);
    await queryRunner.query(`
            ALTER TABLE "follow_entity" DROP COLUMN "followingId"
        `);
    await queryRunner.query(`
            ALTER TABLE "follow_entity" DROP COLUMN "followerId"
        `);
  }
}
