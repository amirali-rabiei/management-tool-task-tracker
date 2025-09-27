-- AlterTable
ALTER TABLE "public"."Notification" ADD CONSTRAINT "Notification_pkey" PRIMARY KEY ("id");

-- DropIndex
DROP INDEX "public"."Notification_id_key";
