CREATE TYPE "account_status" AS ENUM('active', 'suspended', 'banned');--> statement-breakpoint
CREATE TYPE "watch_status" AS ENUM('plan_to_watch', 'watching', 'completed', 'dropped');--> statement-breakpoint
CREATE TABLE "achievements" (
	"achievement_id" serial PRIMARY KEY,
	"name" text NOT NULL,
	"description" text,
	"points_reward" integer DEFAULT 0,
	"icon" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "actors" (
	"actor_id" serial PRIMARY KEY,
	"full_name" text NOT NULL,
	"date_of_birth" date,
	"date_of_death" date,
	"nationality" text,
	"biography" text,
	"photo_url" text,
	"awards_count" integer DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE "admins" (
	"admin_id" serial PRIMARY KEY,
	"username" text NOT NULL UNIQUE,
	"email" text NOT NULL UNIQUE,
	"password_hash" text NOT NULL,
	"full_name" text,
	"phone" text,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "daily_recommendation_log" (
	"log_id" serial PRIMARY KEY,
	"run_date" date NOT NULL UNIQUE,
	"movie_id" integer NOT NULL,
	"sent_count" integer DEFAULT 0,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "directors" (
	"director_id" serial PRIMARY KEY,
	"full_name" text NOT NULL,
	"date_of_birth" date,
	"nationality" text,
	"biography" text,
	"photo_url" text,
	"awards_count" integer DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE "genres" (
	"genre_id" serial PRIMARY KEY,
	"genre_name" text NOT NULL UNIQUE,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "movie_actors" (
	"movie_id" integer,
	"actor_id" integer,
	"role_name" text,
	"is_lead" boolean DEFAULT false,
	CONSTRAINT "movie_actors_pkey" PRIMARY KEY("movie_id","actor_id")
);
--> statement-breakpoint
CREATE TABLE "movie_directors" (
	"movie_id" integer,
	"director_id" integer,
	CONSTRAINT "movie_directors_pkey" PRIMARY KEY("movie_id","director_id")
);
--> statement-breakpoint
CREATE TABLE "movie_genres" (
	"movie_id" integer,
	"genre_id" integer,
	CONSTRAINT "movie_genres_pkey" PRIMARY KEY("movie_id","genre_id")
);
--> statement-breakpoint
CREATE TABLE "movies" (
	"movie_id" serial PRIMARY KEY,
	"title" text NOT NULL,
	"synopsis" text,
	"release_date" date,
	"budget" bigint,
	"box_office" bigint,
	"runtime" integer,
	"language" text,
	"trailer_url" text,
	"poster_url" text,
	"backdrop_url" text,
	"avg_rating" numeric(3,1) DEFAULT '0.0',
	"total_votes" integer DEFAULT 0,
	"added_by_admin" integer,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "notifications" (
	"notif_id" serial PRIMARY KEY,
	"user_id" integer NOT NULL,
	"movie_id" integer,
	"show_id" integer,
	"message" text NOT NULL,
	"is_read" boolean DEFAULT false,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "recommendations" (
	"rec_id" serial PRIMARY KEY,
	"user_id" integer NOT NULL,
	"movie_id" integer,
	"show_id" integer,
	"reason" text,
	"is_daily" boolean DEFAULT false,
	"sent_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "reviews" (
	"review_id" serial PRIMARY KEY,
	"user_id" integer NOT NULL,
	"movie_id" integer,
	"show_id" integer,
	"rating" numeric(2,1) NOT NULL,
	"content" text,
	"contains_spoilers" boolean DEFAULT false,
	"complete_reaction" boolean DEFAULT false,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "screening_platforms" (
	"platform_id" serial PRIMARY KEY,
	"movie_id" integer NOT NULL,
	"platform_name" text NOT NULL,
	"platform_url" text
);
--> statement-breakpoint
CREATE TABLE "show_genres" (
	"show_id" integer,
	"genre_id" integer,
	CONSTRAINT "show_genres_pkey" PRIMARY KEY("show_id","genre_id")
);
--> statement-breakpoint
CREATE TABLE "theaters" (
	"theater_id" serial PRIMARY KEY,
	"movie_id" integer NOT NULL,
	"name" text NOT NULL,
	"location" text
);
--> statement-breakpoint
CREATE TABLE "tv_shows" (
	"show_id" serial PRIMARY KEY,
	"title" text NOT NULL,
	"synopsis" text,
	"first_air_date" date,
	"latest_episode" text,
	"num_episodes" integer DEFAULT 0,
	"total_seasons" integer DEFAULT 0,
	"avg_episode_runtime" integer,
	"poster_url" text,
	"backdrop_url" text,
	"avg_rating" numeric(3,1) DEFAULT '0.0',
	"total_votes" integer DEFAULT 0,
	"added_by_admin" integer,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "user_achievements" (
	"user_id" integer,
	"achievement_id" integer,
	"movie_id" integer,
	"earned_at" timestamp DEFAULT now(),
	CONSTRAINT "user_achievements_pkey" PRIMARY KEY("user_id","achievement_id")
);
--> statement-breakpoint
CREATE TABLE "user_genre_interests" (
	"user_id" integer,
	"genre_id" integer,
	CONSTRAINT "user_genre_interests_pkey" PRIMARY KEY("user_id","genre_id")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"user_id" serial PRIMARY KEY,
	"username" text NOT NULL UNIQUE,
	"email" text NOT NULL UNIQUE,
	"password_hash" text NOT NULL,
	"full_name" text,
	"bio" text,
	"profile_picture" text DEFAULT 'https://api.dicebear.com/7.x/avataaars/svg?seed=default',
	"account_status" "account_status" DEFAULT 'active'::"account_status",
	"preferred_language" text DEFAULT 'English',
	"push_notifications" boolean DEFAULT true,
	"email_notifications" boolean DEFAULT true,
	"last_active" timestamp,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "watchlists" (
	"watchlist_id" serial PRIMARY KEY,
	"user_id" integer NOT NULL,
	"movie_id" integer,
	"show_id" integer,
	"watch_status" "watch_status" DEFAULT 'plan_to_watch'::"watch_status",
	"added_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "daily_recommendation_log" ADD CONSTRAINT "daily_recommendation_log_movie_id_movies_movie_id_fkey" FOREIGN KEY ("movie_id") REFERENCES "movies"("movie_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "movie_actors" ADD CONSTRAINT "movie_actors_movie_id_movies_movie_id_fkey" FOREIGN KEY ("movie_id") REFERENCES "movies"("movie_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "movie_actors" ADD CONSTRAINT "movie_actors_actor_id_actors_actor_id_fkey" FOREIGN KEY ("actor_id") REFERENCES "actors"("actor_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "movie_directors" ADD CONSTRAINT "movie_directors_movie_id_movies_movie_id_fkey" FOREIGN KEY ("movie_id") REFERENCES "movies"("movie_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "movie_directors" ADD CONSTRAINT "movie_directors_director_id_directors_director_id_fkey" FOREIGN KEY ("director_id") REFERENCES "directors"("director_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "movie_genres" ADD CONSTRAINT "movie_genres_movie_id_movies_movie_id_fkey" FOREIGN KEY ("movie_id") REFERENCES "movies"("movie_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "movie_genres" ADD CONSTRAINT "movie_genres_genre_id_genres_genre_id_fkey" FOREIGN KEY ("genre_id") REFERENCES "genres"("genre_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "movies" ADD CONSTRAINT "movies_added_by_admin_admins_admin_id_fkey" FOREIGN KEY ("added_by_admin") REFERENCES "admins"("admin_id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_user_id_users_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_movie_id_movies_movie_id_fkey" FOREIGN KEY ("movie_id") REFERENCES "movies"("movie_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_show_id_tv_shows_show_id_fkey" FOREIGN KEY ("show_id") REFERENCES "tv_shows"("show_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "recommendations" ADD CONSTRAINT "recommendations_user_id_users_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "recommendations" ADD CONSTRAINT "recommendations_movie_id_movies_movie_id_fkey" FOREIGN KEY ("movie_id") REFERENCES "movies"("movie_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "recommendations" ADD CONSTRAINT "recommendations_show_id_tv_shows_show_id_fkey" FOREIGN KEY ("show_id") REFERENCES "tv_shows"("show_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_user_id_users_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_movie_id_movies_movie_id_fkey" FOREIGN KEY ("movie_id") REFERENCES "movies"("movie_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_show_id_tv_shows_show_id_fkey" FOREIGN KEY ("show_id") REFERENCES "tv_shows"("show_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "screening_platforms" ADD CONSTRAINT "screening_platforms_movie_id_movies_movie_id_fkey" FOREIGN KEY ("movie_id") REFERENCES "movies"("movie_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "show_genres" ADD CONSTRAINT "show_genres_show_id_tv_shows_show_id_fkey" FOREIGN KEY ("show_id") REFERENCES "tv_shows"("show_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "show_genres" ADD CONSTRAINT "show_genres_genre_id_genres_genre_id_fkey" FOREIGN KEY ("genre_id") REFERENCES "genres"("genre_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "theaters" ADD CONSTRAINT "theaters_movie_id_movies_movie_id_fkey" FOREIGN KEY ("movie_id") REFERENCES "movies"("movie_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "tv_shows" ADD CONSTRAINT "tv_shows_added_by_admin_admins_admin_id_fkey" FOREIGN KEY ("added_by_admin") REFERENCES "admins"("admin_id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "user_achievements" ADD CONSTRAINT "user_achievements_user_id_users_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "user_achievements" ADD CONSTRAINT "user_achievements_uX7FVb9iFd6r_fkey" FOREIGN KEY ("achievement_id") REFERENCES "achievements"("achievement_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "user_achievements" ADD CONSTRAINT "user_achievements_movie_id_movies_movie_id_fkey" FOREIGN KEY ("movie_id") REFERENCES "movies"("movie_id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "user_genre_interests" ADD CONSTRAINT "user_genre_interests_user_id_users_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "user_genre_interests" ADD CONSTRAINT "user_genre_interests_genre_id_genres_genre_id_fkey" FOREIGN KEY ("genre_id") REFERENCES "genres"("genre_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "watchlists" ADD CONSTRAINT "watchlists_user_id_users_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "watchlists" ADD CONSTRAINT "watchlists_movie_id_movies_movie_id_fkey" FOREIGN KEY ("movie_id") REFERENCES "movies"("movie_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "watchlists" ADD CONSTRAINT "watchlists_show_id_tv_shows_show_id_fkey" FOREIGN KEY ("show_id") REFERENCES "tv_shows"("show_id") ON DELETE CASCADE;