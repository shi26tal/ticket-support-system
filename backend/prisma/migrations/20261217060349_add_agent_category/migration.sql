-- CreateTable
CREATE TABLE "AgentCategory" (
    "id" SERIAL NOT NULL,
    "agentId" INTEGER NOT NULL,
    "categoryId" INTEGER NOT NULL,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AgentCategory_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AgentCategory_categoryId_idx" ON "AgentCategory"("categoryId");

-- CreateIndex
CREATE UNIQUE INDEX "AgentCategory_agentId_categoryId_key" ON "AgentCategory"("agentId", "categoryId");

-- AddForeignKey
ALTER TABLE "AgentCategory" ADD CONSTRAINT "AgentCategory_agentId_fkey" FOREIGN KEY ("agentId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AgentCategory" ADD CONSTRAINT "AgentCategory_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "TicketCategory"("id") ON DELETE CASCADE ON UPDATE CASCADE;
