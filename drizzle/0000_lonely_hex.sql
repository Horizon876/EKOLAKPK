CREATE TABLE "products" (
	"slug" varchar(255) PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"ral" varchar(50) NOT NULL,
	"ral_name" varchar(255) NOT NULL,
	"finish" varchar(100) NOT NULL,
	"weight" varchar(50) NOT NULL,
	"price" varchar(50) NOT NULL,
	"old_price" varchar(50),
	"badge" varchar(100),
	"badge_color" varchar(50),
	"swatch" varchar(50) NOT NULL,
	"category" varchar(50) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
