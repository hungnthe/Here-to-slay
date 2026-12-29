CREATE TABLE "Room" (
    "code" VARCHAR(8) PRIMARY KEY,
    "charge" INTEGER NOT NULL DEFAULT 0 CHECK ("charge" >= 0)
);
