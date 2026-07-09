CREATE TYPE "consultation_status" AS ENUM('pending', 'confirmed', 'completed', 'cancelled');--> statement-breakpoint
CREATE TABLE "doctors" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"name" varchar(150) NOT NULL,
	"slug" varchar(150) NOT NULL UNIQUE,
	"qualification" text NOT NULL,
	"experience" integer NOT NULL,
	"profile_image" text,
	"bio" text,
	"hospital" varchar(255),
	"languages" text[],
	"consultation_fee" integer,
	"available_days" text[],
	"available_time" varchar(100),
	"phone" varchar(20),
	"email" varchar(255),
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "specializations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"name" varchar(150) NOT NULL,
	"slug" varchar(150) NOT NULL UNIQUE,
	"description" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "doctor_specializations" (
	"doctor_id" uuid,
	"specialization_id" uuid,
	CONSTRAINT "doctor_specializations_pkey" PRIMARY KEY("doctor_id","specialization_id")
);
--> statement-breakpoint
CREATE TABLE "treatments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"name" varchar(200) NOT NULL,
	"slug" varchar(200) NOT NULL UNIQUE,
	"short_description" text,
	"full_description" text,
	"duration" varchar(100),
	"success_rate" integer,
	"specialization_id" uuid NOT NULL,
	"recovery_time" varchar(100),
	"hero_image" text,
	"when_needed" text[],
	"procedure_steps" text[],
	"benefits" text[],
	"faq" jsonb,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "consultations" ADD COLUMN "treatment_id" uuid;--> statement-breakpoint
ALTER TABLE "consultations" ADD COLUMN "doctor_id" uuid;--> statement-breakpoint
ALTER TABLE "consultations" ADD COLUMN "status" "consultation_status" DEFAULT 'pending'::"consultation_status" NOT NULL;--> statement-breakpoint
ALTER TABLE "consultations" ADD COLUMN "updated_at" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "consultations" DROP COLUMN "treatment";--> statement-breakpoint
ALTER TABLE "consultations" ALTER COLUMN "name" SET DATA TYPE varchar(150) USING "name"::varchar(150);--> statement-breakpoint
ALTER TABLE "consultations" ALTER COLUMN "phone" SET DATA TYPE varchar(20) USING "phone"::varchar(20);--> statement-breakpoint
CREATE INDEX "consultation_status_idx" ON "consultations" ("status");--> statement-breakpoint
CREATE INDEX "consultation_created_at_idx" ON "consultations" ("created_at");--> statement-breakpoint
CREATE INDEX "consultation_doctor_idx" ON "consultations" ("doctor_id");--> statement-breakpoint
CREATE INDEX "doctor_idx" ON "doctor_specializations" ("doctor_id");--> statement-breakpoint
CREATE INDEX "specialization_idx" ON "doctor_specializations" ("specialization_id");--> statement-breakpoint
ALTER TABLE "consultations" ADD CONSTRAINT "consultations_treatment_id_treatments_id_fkey" FOREIGN KEY ("treatment_id") REFERENCES "treatments"("id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "consultations" ADD CONSTRAINT "consultations_doctor_id_doctors_id_fkey" FOREIGN KEY ("doctor_id") REFERENCES "doctors"("id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "doctor_specializations" ADD CONSTRAINT "doctor_specializations_doctor_id_doctors_id_fkey" FOREIGN KEY ("doctor_id") REFERENCES "doctors"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "doctor_specializations" ADD CONSTRAINT "doctor_specializations_ptjfPbFGdNIB_fkey" FOREIGN KEY ("specialization_id") REFERENCES "specializations"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "treatments" ADD CONSTRAINT "treatments_specialization_id_specializations_id_fkey" FOREIGN KEY ("specialization_id") REFERENCES "specializations"("id");