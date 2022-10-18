const { MigrationInterface, QueryRunner } = require("typeorm");

module.exports = class AddSession1647182698758 {

    async up(queryRunner) {
        await queryRunner.query(
            `CREATE TABLE "session" ("sid" character varying NOT NULL, "sess" jsonb NOT NULL, "expire" TIMESTAMP NOT NULL, CONSTRAINT "PK_7575923e18b495ed2307ae629ae" PRIMARY KEY ("sid"))`,
        );
    }

    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE "session"`);

    }
}
        