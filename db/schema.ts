import {
  pgTable,
  serial,
  integer,
  bigint,
  text,
  boolean,
  numeric,
  date,
  timestamp,
  pgEnum,
  primaryKey,
} from "drizzle-orm/pg-core";

export const accountStatusEnum = pgEnum("account_status", ["active", "suspended", "banned"]);
export const watchStatusEnum = pgEnum("watch_status", ["plan_to_watch", "watching", "completed", "dropped"]);

export const admins = pgTable("admins", {
  id: serial("admin_id").primaryKey(),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  fullName: text("full_name"),
  phone: text("phone"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const users = pgTable("users", {
  id: serial("user_id").primaryKey(),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  fullName: text("full_name"),
  bio: text("bio"),
  profilePicture: text("profile_picture").default("https://api.dicebear.com/7.x/avataaars/svg?seed=default"),
  accountStatus: accountStatusEnum("account_status").default("active"),
  preferredLanguage: text("preferred_language").default("English"),
  pushNotifications: boolean("push_notifications").default(true),
  emailNotifications: boolean("email_notifications").default(true),
  lastActive: timestamp("last_active"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const genres = pgTable("genres", {
  id: serial("genre_id").primaryKey(),
  genreName: text("genre_name").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const actors = pgTable("actors", {
  id: serial("actor_id").primaryKey(),
  fullName: text("full_name").notNull(),
  dateOfBirth: date("date_of_birth"),
  dateOfDeath: date("date_of_death"),
  nationality: text("nationality"),
  biography: text("biography"),
  photoUrl: text("photo_url"),
  awardsCount: integer("awards_count").default(0),
});

export const directors = pgTable("directors", {
  id: serial("director_id").primaryKey(),
  fullName: text("full_name").notNull(),
  dateOfBirth: date("date_of_birth"),
  nationality: text("nationality"),
  biography: text("biography"),
  photoUrl: text("photo_url"),
  awardsCount: integer("awards_count").default(0),
});

export const achievements = pgTable("achievements", {
  id: serial("achievement_id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  pointsReward: integer("points_reward").default(0),
  icon: text("icon"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const movies = pgTable("movies", {
  id: serial("movie_id").primaryKey(),
  title: text("title").notNull(),
  synopsis: text("synopsis"),
  releaseDate: date("release_date"),
  budget: bigint("budget", { mode: "number" }),
  boxOffice: bigint("box_office", { mode: "number" }),
  runtime: integer("runtime"),
  language: text("language"),
  trailerUrl: text("trailer_url"),
  posterUrl: text("poster_url"),
  backdropUrl: text("backdrop_url"),
  avgRating: numeric("avg_rating", { precision: 3, scale: 1 }).default("0.0"),
  totalVotes: integer("total_votes").default(0),
  addedByAdmin: integer("added_by_admin").references(() => admins.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const tvShows = pgTable("tv_shows", {
  id: serial("show_id").primaryKey(),
  title: text("title").notNull(),
  synopsis: text("synopsis"),
  firstAirDate: date("first_air_date"),
  latestEpisode: text("latest_episode"),
  numEpisodes: integer("num_episodes").default(0),
  totalSeasons: integer("total_seasons").default(0),
  avgEpisodeRuntime: integer("avg_episode_runtime"),
  posterUrl: text("poster_url"),
  backdropUrl: text("backdrop_url"),
  avgRating: numeric("avg_rating", { precision: 3, scale: 1 }).default("0.0"),
  totalVotes: integer("total_votes").default(0),
  addedByAdmin: integer("added_by_admin").references(() => admins.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const movieActors = pgTable("movie_actors", {
  movieId: integer("movie_id").notNull().references(() => movies.id, { onDelete: "cascade" }),
  actorId: integer("actor_id").notNull().references(() => actors.id, { onDelete: "cascade" }),
  roleName: text("role_name"),
  isLead: boolean("is_lead").default(false),
}, (table) => ({
  pk: primaryKey({ columns: [table.movieId, table.actorId] }),
}));

export const movieDirectors = pgTable("movie_directors", {
  movieId: integer("movie_id").notNull().references(() => movies.id, { onDelete: "cascade" }),
  directorId: integer("director_id").notNull().references(() => directors.id, { onDelete: "cascade" }),
}, (table) => ({
  pk: primaryKey({ columns: [table.movieId, table.directorId] }),
}));

export const movieGenres = pgTable("movie_genres", {
  movieId: integer("movie_id").notNull().references(() => movies.id, { onDelete: "cascade" }),
  genreId: integer("genre_id").notNull().references(() => genres.id, { onDelete: "cascade" }),
}, (table) => ({
  pk: primaryKey({ columns: [table.movieId, table.genreId] }),
}));

export const showGenres = pgTable("show_genres", {
  showId: integer("show_id").notNull().references(() => tvShows.id, { onDelete: "cascade" }),
  genreId: integer("genre_id").notNull().references(() => genres.id, { onDelete: "cascade" }),
}, (table) => ({
  pk: primaryKey({ columns: [table.showId, table.genreId] }),
}));

export const screeningPlatforms = pgTable("screening_platforms", {
  id: serial("platform_id").primaryKey(),
  movieId: integer("movie_id").notNull().references(() => movies.id, { onDelete: "cascade" }),
  platformName: text("platform_name").notNull(),
  platformUrl: text("platform_url"),
});

export const theaters = pgTable("theaters", {
  id: serial("theater_id").primaryKey(),
  movieId: integer("movie_id").notNull().references(() => movies.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  location: text("location"),
});

export const reviews = pgTable("reviews", {
  id: serial("review_id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  movieId: integer("movie_id").references(() => movies.id, { onDelete: "cascade" }),
  showId: integer("show_id").references(() => tvShows.id, { onDelete: "cascade" }),
  rating: numeric("rating", { precision: 2, scale: 1 }).notNull(),
  content: text("content"),
  containsSpoilers: boolean("contains_spoilers").default(false),
  completeReaction: boolean("complete_reaction").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const watchlists = pgTable("watchlists", {
  id: serial("watchlist_id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  movieId: integer("movie_id").references(() => movies.id, { onDelete: "cascade" }),
  showId: integer("show_id").references(() => tvShows.id, { onDelete: "cascade" }),
  watchStatus: watchStatusEnum("watch_status").default("plan_to_watch"),
  addedAt: timestamp("added_at").defaultNow(),
});

export const notifications = pgTable("notifications", {
  id: serial("notif_id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  movieId: integer("movie_id").references(() => movies.id, { onDelete: "cascade" }),
  showId: integer("show_id").references(() => tvShows.id, { onDelete: "cascade" }),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const recommendations = pgTable("recommendations", {
  id: serial("rec_id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  movieId: integer("movie_id").references(() => movies.id, { onDelete: "cascade" }),
  showId: integer("show_id").references(() => tvShows.id, { onDelete: "cascade" }),
  reason: text("reason"),
  isDaily: boolean("is_daily").default(false),
  sentAt: timestamp("sent_at").defaultNow(),
});

export const dailyRecommendationLog = pgTable("daily_recommendation_log", {
  id: serial("log_id").primaryKey(),
  runDate: date("run_date").notNull().unique(),
  movieId: integer("movie_id").notNull().references(() => movies.id, { onDelete: "cascade" }),
  sentCount: integer("sent_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const userAchievements = pgTable("user_achievements", {
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  achievementId: integer("achievement_id").notNull().references(() => achievements.id, { onDelete: "cascade" }),
  movieId: integer("movie_id").references(() => movies.id, { onDelete: "set null" }),
  earnedAt: timestamp("earned_at").defaultNow(),
}, (table) => ({
  pk: primaryKey({ columns: [table.userId, table.achievementId] }),
}));

export const userGenreInterests = pgTable("user_genre_interests", {
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  genreId: integer("genre_id").notNull().references(() => genres.id, { onDelete: "cascade" }),
}, (table) => ({
  pk: primaryKey({ columns: [table.userId, table.genreId] }),
}));
