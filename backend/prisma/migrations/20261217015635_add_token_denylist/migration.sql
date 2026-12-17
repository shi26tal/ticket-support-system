-- CreateTable
CREATE TABLE "TokenDenyList" (
    "id" SERIAL NOT NULL,
    "jti" TEXT NOT NULL,
    "expiresAt" TIMESTAMPTZ NOT NULL,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TokenDenyList_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TokenDenyList_jti_key" ON "TokenDenyList"("jti");

-- CreateIndex
CREATE INDEX "TokenDenyList_expiresAt_idx" ON "TokenDenyList"("expiresAt");
