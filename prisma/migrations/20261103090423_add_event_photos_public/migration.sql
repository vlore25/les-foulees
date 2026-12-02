-- CreateTable
CREATE TABLE "EventPublicPhotos" (
    "id" TEXT NOT NULL,
    "imgUrl" TEXT NOT NULL,
    "eventId" TEXT NOT NULL,

    CONSTRAINT "EventPublicPhotos_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "EventPublicPhotos" ADD CONSTRAINT "EventPublicPhotos_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;
