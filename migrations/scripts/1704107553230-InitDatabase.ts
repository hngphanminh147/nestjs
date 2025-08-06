import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitDatabase1704107553230 implements MigrationInterface {
  name = 'InitDatabase1704107553230';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `
      CREATE TABLE "child" 
      ("id" SERIAL NOT NULL,
      "created_date" TIMESTAMP NOT NULL DEFAULT now(),
      "update_date" TIMESTAMP NOT NULL DEFAULT now(),
      "delete_date" TIMESTAMP,
      "x" integer NOT NULL,
      "y" integer NOT NULL,
      "width" integer NOT NULL,
      "height" integer NOT NULL,
      CONSTRAINT "PK_72eb004f1def8369f10e0eee572" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "simple" ("id" SERIAL NOT NULL,
      "created_date" TIMESTAMP NOT NULL DEFAULT now(),
      "update_date" TIMESTAMP NOT NULL DEFAULT now(),
      "delete_date" TIMESTAMP,
      "name" character varying NOT NULL,
      "children" character varying NOT NULL,
      CONSTRAINT "PK_d6db1ab4ee9ad9dbe86c64e4cc3" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "simple"`);
    await queryRunner.query(`DROP TABLE "child"`);
  }
}
