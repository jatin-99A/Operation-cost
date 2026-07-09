CREATE TABLE "consultations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"name" varchar(100) NOT NULL,
	"phone" varchar(15) NOT NULL,
	"email" varchar(255),
	"treatment" varchar(100) NOT NULL,
	"message" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
