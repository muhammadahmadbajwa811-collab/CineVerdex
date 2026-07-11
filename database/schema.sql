-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: cineverdex
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `achievements`
--

DROP TABLE IF EXISTS `achievements`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `achievements` (
  `achievement_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `points_reward` int DEFAULT '0',
  `icon` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`achievement_id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `achievements`
--

LOCK TABLES `achievements` WRITE;
/*!40000 ALTER TABLE `achievements` DISABLE KEYS */;
INSERT INTO `achievements` VALUES (1,'First Watch','Watched your first movie',10,'?','2026-06-07 14:56:21'),(2,'Binge Watcher','Watched 10 movies',50,'?','2026-06-07 14:56:21'),(3,'Film Buff','Watched 50 movies',200,'?','2026-06-07 14:56:21'),(4,'Cinephile','Watched 100 movies',500,'⭐','2026-06-07 14:56:21'),(5,'Critic','Wrote your first review',15,'✍️','2026-06-07 14:56:21'),(6,'Top Reviewer','Wrote 25 reviews',100,'?','2026-06-07 14:56:21'),(7,'Genre Explorer','Added 5 different genres to interests',30,'?','2026-06-07 14:56:21'),(8,'Night Owl','Watched a midnight release',25,'?','2026-06-07 14:56:21'),(9,'Trendsetter','Recommended a movie before it went viral',75,'?','2026-06-07 14:56:21'),(10,'Completionist','Finished an entire TV series',80,'✅','2026-06-07 14:56:21');
/*!40000 ALTER TABLE `achievements` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `actors`
--

DROP TABLE IF EXISTS `actors`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `actors` (
  `actor_id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_of_birth` date DEFAULT NULL,
  `date_of_death` date DEFAULT NULL,
  `nationality` varchar(60) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `biography` text COLLATE utf8mb4_unicode_ci,
  `photo_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `awards_count` int DEFAULT '0',
  PRIMARY KEY (`actor_id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `actors`
--

LOCK TABLES `actors` WRITE;
/*!40000 ALTER TABLE `actors` DISABLE KEYS */;
INSERT INTO `actors` VALUES (1,'Leonardo DiCaprio','1974-11-11',NULL,'American','One of the most acclaimed actors of his generation.','https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Leonardo_DiCaprio_2010.jpg/440px-Leonardo_DiCaprio_2010.jpg',6),(2,'Christian Bale','1974-01-30',NULL,'British','Known for extreme physical transformations for roles.','https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Christian_Bale_-_SDCC_2012.jpg/440px-Christian_Bale_-_SDCC_2012.jpg',4),(3,'Heath Ledger','1979-04-04',NULL,'Australian','Acclaimed for his posthumous Oscar-winning role as the Joker.','https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Heath_Ledger_%282006%29.jpg/440px-Heath_Ledger_%282006%29.jpg',2),(4,'Cate Blanchett','1969-05-14',NULL,'Australian','Two-time Academy Award winner.','https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Cate_Blanchett_2016.jpg/440px-Cate_Blanchett_2016.jpg',8),(5,'Meryl Streep','1949-06-22',NULL,'American','Most nominated actor in Oscar history.','https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Meryl_Streep_2012.jpg/440px-Meryl_Streep_2012.jpg',21),(6,'Brad Pitt','1963-12-18',NULL,'American','Producer and actor with range across genres.','https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Brad_Pitt_2019_by_Glenn_Francis.jpg/440px-Brad_Pitt_2019_by_Glenn_Francis.jpg',5),(7,'Joaquin Phoenix','1974-10-28',NULL,'American','Known for deeply immersive performances.','https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Joaquin_Phoenix_2014_%28cropped%29.jpg/440px-Joaquin_Phoenix_2014_%28cropped%29.jpg',4),(8,'Timothee Chalamet','2000-12-27',NULL,'American-French','Rising star of modern cinema.','https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Timoth%C3%A9e_Chalamet_2019_by_Glenn_Francis.jpg/440px-Timoth%C3%A9e_Chalamet_2019_by_Glenn_Francis.jpg',3),(9,'Scarlett Johansson','1984-11-22',NULL,'American','One of the highest-grossing actors ever.','https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Scarlett_Johansson_2010_%28cropped%29.jpg/440px-Scarlett_Johansson_2010_%28cropped%29.jpg',5),(10,'Robert Downey Jr.','1965-04-04',NULL,'American','Known for Iron Man and diverse roles.','https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Robert_Downey_Jr_2014_Comic_Con_%28cropped%29.jpg/440px-Robert_Downey_Jr_2014_Comic_Con_%28cropped%29.jpg',7);
/*!40000 ALTER TABLE `actors` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admins` (
  `admin_id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `phone` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`admin_id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES (1,'superadmin','admin@cineverdex.com','$2b$10$ueoM25q7MkuvydX8I9xTmuHpAO/3bW5pwyiDB49jCsn58mzrISzgC','CineVerdex Admin',NULL,1,'2026-06-07 14:56:21');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `daily_recommendation_log`
--

DROP TABLE IF EXISTS `daily_recommendation_log`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `daily_recommendation_log` (
  `log_id` int NOT NULL AUTO_INCREMENT,
  `run_date` date NOT NULL,
  `movie_id` int NOT NULL,
  `sent_count` int DEFAULT '0',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`log_id`),
  UNIQUE KEY `run_date` (`run_date`),
  KEY `movie_id` (`movie_id`),
  CONSTRAINT `daily_recommendation_log_ibfk_1` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`movie_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `daily_recommendation_log`
--

LOCK TABLES `daily_recommendation_log` WRITE;
/*!40000 ALTER TABLE `daily_recommendation_log` DISABLE KEYS */;
INSERT INTO `daily_recommendation_log` VALUES (1,'2026-06-08',8,5,'2026-06-08 13:00:00'),(2,'2026-06-09',8,5,'2026-06-09 13:00:00');
/*!40000 ALTER TABLE `daily_recommendation_log` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `directors`
--

DROP TABLE IF EXISTS `directors`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `directors` (
  `director_id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_of_birth` date DEFAULT NULL,
  `nationality` varchar(60) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `biography` text COLLATE utf8mb4_unicode_ci,
  `photo_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `awards_count` int DEFAULT '0',
  PRIMARY KEY (`director_id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directors`
--

LOCK TABLES `directors` WRITE;
/*!40000 ALTER TABLE `directors` DISABLE KEYS */;
INSERT INTO `directors` VALUES (1,'Christopher Nolan','1970-07-30','British-American','Renowned for mind-bending narratives and practical filmmaking.','https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Christopher_Nolan_Cannes_2018.jpg/440px-Christopher_Nolan_Cannes_2018.jpg',5),(2,'Martin Scorsese','1942-11-17','American','Master of crime dramas and character studies.','https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Martin_Scorsese_2010.jpg/440px-Martin_Scorsese_2010.jpg',8),(3,'Quentin Tarantino','1963-03-27','American','Known for non-linear narratives and stylized dialogue.','https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Quentin_Tarantino_2019.jpg/440px-Quentin_Tarantino_2019.jpg',4),(4,'Steven Spielberg','1946-12-18','American','Defining figure of New Hollywood cinema.','https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Steven_Spielberg_2016.jpg/440px-Steven_Spielberg_2016.jpg',12),(5,'James Cameron','1954-08-16','Canadian-American','Pioneer of visual effects and 3D filmmaking.','https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/James_Cameron_2014.jpg/440px-James_Cameron_2014.jpg',7),(6,'Bong Joon-ho','1969-09-14','South Korean','First non-English film to win Best Picture Oscar.','https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Bong_Joon-ho_2019.jpg/440px-Bong_Joon-ho_2019.jpg',3),(7,'Denis Villeneuve','1967-10-03','Canadian','Known for cerebral sci-fi epics.','https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Denis_Villeneuve_%282017%29_%28cropped%29.jpg/440px-Denis_Villeneuve_%282017%29_%28cropped%29.jpg',3),(8,'Ridley Scott','1937-11-30','British','Master of visual world-building.','https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Ridley_Scott_2015.jpg/440px-Ridley_Scott_2015.jpg',6);
/*!40000 ALTER TABLE `directors` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `genres`
--

DROP TABLE IF EXISTS `genres`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `genres` (
  `genre_id` int NOT NULL AUTO_INCREMENT,
  `genre_name` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`genre_id`),
  UNIQUE KEY `genre_name` (`genre_name`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `genres`
--

LOCK TABLES `genres` WRITE;
/*!40000 ALTER TABLE `genres` DISABLE KEYS */;
INSERT INTO `genres` VALUES (1,'Action','2026-06-07 14:56:21'),(2,'Adventure','2026-06-07 14:56:21'),(3,'Animation','2026-06-07 14:56:21'),(4,'Comedy','2026-06-07 14:56:21'),(5,'Crime','2026-06-07 14:56:21'),(6,'Documentary','2026-06-07 14:56:21'),(7,'Drama','2026-06-07 14:56:21'),(8,'Fantasy','2026-06-07 14:56:21'),(9,'Horror','2026-06-07 14:56:21'),(10,'Mystery','2026-06-07 14:56:21'),(11,'Romance','2026-06-07 14:56:21'),(12,'Sci-Fi','2026-06-07 14:56:21'),(13,'Thriller','2026-06-07 14:56:21'),(14,'Western','2026-06-07 14:56:21'),(15,'Biography','2026-06-07 14:56:21'),(16,'History','2026-06-07 14:56:21'),(17,'Musical','2026-06-07 14:56:21'),(18,'Sport','2026-06-07 14:56:21'),(19,'War','2026-06-07 14:56:21'),(20,'Family','2026-06-07 14:56:21');
/*!40000 ALTER TABLE `genres` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `movie_actors`
--

DROP TABLE IF EXISTS `movie_actors`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `movie_actors` (
  `movie_id` int NOT NULL,
  `actor_id` int NOT NULL,
  `role_name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_lead` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`movie_id`,`actor_id`),
  KEY `actor_id` (`actor_id`),
  CONSTRAINT `movie_actors_ibfk_1` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`movie_id`) ON DELETE CASCADE,
  CONSTRAINT `movie_actors_ibfk_2` FOREIGN KEY (`actor_id`) REFERENCES `actors` (`actor_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `movie_actors`
--

LOCK TABLES `movie_actors` WRITE;
/*!40000 ALTER TABLE `movie_actors` DISABLE KEYS */;
INSERT INTO `movie_actors` VALUES (1,1,'Cobb',1),(1,2,'Eames',0),(3,1,'Cooper',1),(4,6,'Vincent Vega',1),(6,7,'Arthur Fleck',1),(9,9,'Natasha Romanoff',0),(9,10,'Tony Stark',1),(10,8,'Paul Atreides',1),(11,1,'J. Robert Oppenheimer',1),(12,6,'Michael Corleone',1);
/*!40000 ALTER TABLE `movie_actors` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `movie_directors`
--

DROP TABLE IF EXISTS `movie_directors`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `movie_directors` (
  `movie_id` int NOT NULL,
  `director_id` int NOT NULL,
  PRIMARY KEY (`movie_id`,`director_id`),
  KEY `director_id` (`director_id`),
  CONSTRAINT `movie_directors_ibfk_1` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`movie_id`) ON DELETE CASCADE,
  CONSTRAINT `movie_directors_ibfk_2` FOREIGN KEY (`director_id`) REFERENCES `directors` (`director_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `movie_directors`
--

LOCK TABLES `movie_directors` WRITE;
/*!40000 ALTER TABLE `movie_directors` DISABLE KEYS */;
INSERT INTO `movie_directors` VALUES (1,1),(3,1),(11,1),(12,2),(4,3),(7,3),(9,4),(5,6),(10,7);
/*!40000 ALTER TABLE `movie_directors` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `movie_genres`
--

DROP TABLE IF EXISTS `movie_genres`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `movie_genres` (
  `movie_id` int NOT NULL,
  `genre_id` int NOT NULL,
  PRIMARY KEY (`movie_id`,`genre_id`),
  KEY `genre_id` (`genre_id`),
  CONSTRAINT `movie_genres_ibfk_1` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`movie_id`) ON DELETE CASCADE,
  CONSTRAINT `movie_genres_ibfk_2` FOREIGN KEY (`genre_id`) REFERENCES `genres` (`genre_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `movie_genres`
--

LOCK TABLES `movie_genres` WRITE;
/*!40000 ALTER TABLE `movie_genres` DISABLE KEYS */;
INSERT INTO `movie_genres` VALUES (9,1),(3,2),(9,2),(10,2),(4,5),(5,5),(6,5),(12,5),(1,7),(3,7),(4,7),(5,7),(6,7),(7,7),(8,7),(10,7),(11,7),(12,7),(1,12),(3,12),(9,12),(10,12),(1,13),(4,13),(5,13),(6,13),(7,13),(11,15),(11,16);
/*!40000 ALTER TABLE `movie_genres` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `movies`
--

DROP TABLE IF EXISTS `movies`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `movies` (
  `movie_id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `synopsis` text COLLATE utf8mb4_unicode_ci,
  `release_date` date DEFAULT NULL,
  `budget` bigint DEFAULT NULL,
  `box_office` bigint DEFAULT NULL,
  `runtime` int DEFAULT NULL COMMENT 'in minutes',
  `language` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `trailer_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `poster_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `backdrop_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `avg_rating` decimal(3,1) DEFAULT '0.0',
  `total_votes` int DEFAULT '0',
  `added_by_admin` int DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`movie_id`),
  KEY `added_by_admin` (`added_by_admin`),
  KEY `idx_movies_rating` (`avg_rating` DESC),
  KEY `idx_movies_release` (`release_date` DESC),
  CONSTRAINT `movies_ibfk_1` FOREIGN KEY (`added_by_admin`) REFERENCES `admins` (`admin_id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `movies`
--

LOCK TABLES `movies` WRITE;
/*!40000 ALTER TABLE `movies` DISABLE KEYS */;
INSERT INTO `movies` VALUES (1,'Inception','A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.','2010-07-16',160000000,836800000,148,'English','https://www.youtube.com/watch?v=YoHD9XEInc0','https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg','https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg',4.8,980000,1,'2026-06-07 14:56:21','2026-06-08 00:59:19'),(3,'Interstellar','A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.','2014-11-07',165000000,773342399,169,'English','https://www.youtube.com/watch?v=zSWdZVtXT7E','https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg','https://image.tmdb.org/t/p/original/xu9zaAevzQ5nnrsXN6JcahLnG4i.jpg',4.7,850000,1,'2026-06-07 14:56:21','2026-06-07 14:56:21'),(4,'Pulp Fiction','The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.','1994-10-14',8000000,213928762,154,'English','https://www.youtube.com/watch?v=s7EdQ4FqbhY','https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg','https://image.tmdb.org/t/p/original/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg',4.7,920000,1,'2026-06-07 14:56:21','2026-06-07 14:56:21'),(5,'Parasite','A poor family schemes to become employed by a wealthy family, but things take a sinister turn.','2019-10-11',11400000,263100000,132,'Korean','https://www.youtube.com/watch?v=5xH0HfJHsaY','https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg','https://image.tmdb.org/t/p/original/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg',4.6,720000,1,'2026-06-07 14:56:21','2026-06-07 14:56:21'),(6,'Joker','A failed stand-up comedian is driven insane and becomes a nihilistic criminal.','2019-10-04',55000000,1074251311,122,'English','https://www.youtube.com/watch?v=zAGVQLHvwOY','https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg','https://image.tmdb.org/t/p/original/n6bUvigpRFqSwmPp1m2YADdbRBc.jpg',4.5,810000,1,'2026-06-07 14:56:21','2026-06-07 14:56:21'),(7,'Fight Club','An insomniac office worker forms an underground fight club with a soap salesman.','1999-10-15',63000000,101200000,139,'English','https://www.youtube.com/watch?v=SUXWAEX2jlg','https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg','https://image.tmdb.org/t/p/original/hZkgoQYus5vegHoetLkCJzb17zJ.jpg',4.7,890000,1,'2026-06-07 14:56:21','2026-06-07 14:56:21'),(8,'The Shawshank Redemption','Two imprisoned men bond over several years, finding solace and eventual redemption through acts of common decency.','1994-09-23',25000000,58300000,142,'English','https://www.youtube.com/watch?v=6hB3S9bIaco','https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg','https://image.tmdb.org/t/p/original/avedvodAZUcwqevBfm8p4G2NziQ.jpg',5.0,1,1,'2026-06-07 14:56:21','2026-06-08 01:24:14'),(9,'Avengers: Endgame','After Thanos snaps away half the universe, the Avengers must assemble once more to reverse the damage.','2019-04-26',356000000,2797800564,181,'English','https://www.youtube.com/watch?v=TcMBFSGVi1c','https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg','https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg',4.4,950000,1,'2026-06-07 14:56:21','2026-06-07 14:56:21'),(10,'Dune: Part Two','Paul Atreides continues his journey among the Fremen while confronting his destiny.','2024-03-01',190000000,711800000,166,'English','https://www.youtube.com/watch?v=Way9Dexny3w','https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg','https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',4.5,520000,1,'2026-06-07 14:56:21','2026-06-07 14:56:21'),(11,'Oppenheimer','The story of J. Robert Oppenheimer and the Manhattan Project that created the atomic bomb.','2023-07-21',100000000,952000000,180,'English','https://www.youtube.com/watch?v=uYPbbksJxIg','https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg','https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',4.6,680000,1,'2026-06-07 14:56:21','2026-06-07 14:56:21'),(12,'The Godfather','The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.','1972-03-24',6000000,246120974,175,'English','https://www.youtube.com/watch?v=sY1S34973zA','https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg','https://image.tmdb.org/t/p/original/tmU7GeKVybMWFButWEGl2M4GeiP.jpg',4.9,1050000,1,'2026-06-07 14:56:21','2026-06-08 00:59:19');
/*!40000 ALTER TABLE `movies` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notifications`
--

DROP TABLE IF EXISTS `notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notifications` (
  `notif_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `movie_id` int DEFAULT NULL,
  `show_id` int DEFAULT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_read` tinyint(1) DEFAULT '0',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`notif_id`),
  KEY `movie_id` (`movie_id`),
  KEY `show_id` (`show_id`),
  KEY `idx_notif_user_unread` (`user_id`,`is_read`),
  CONSTRAINT `notifications_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE,
  CONSTRAINT `notifications_ibfk_2` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`movie_id`) ON DELETE CASCADE,
  CONSTRAINT `notifications_ibfk_3` FOREIGN KEY (`show_id`) REFERENCES `tv_shows` (`show_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=30 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notifications`
--

LOCK TABLES `notifications` WRITE;
/*!40000 ALTER TABLE `notifications` DISABLE KEYS */;
INSERT INTO `notifications` VALUES (1,1,NULL,NULL,'Hello',0,'2026-06-08 01:27:08'),(2,2,NULL,NULL,'Hello',0,'2026-06-08 01:27:08'),(3,3,NULL,NULL,'Hello',0,'2026-06-08 01:27:08'),(4,4,NULL,NULL,'Hello',1,'2026-06-08 01:27:08'),(5,1,8,NULL,'? Today\'s Pick: \"The Shawshank Redemption\" — Two imprisoned men bond over several years, finding solace and eventual redempti...',0,'2026-06-08 13:00:00'),(6,2,8,NULL,'? Today\'s Pick: \"The Shawshank Redemption\" — Two imprisoned men bond over several years, finding solace and eventual redempti...',0,'2026-06-08 13:00:00'),(7,3,8,NULL,'? Today\'s Pick: \"The Shawshank Redemption\" — Two imprisoned men bond over several years, finding solace and eventual redempti...',0,'2026-06-08 13:00:00'),(8,4,8,NULL,'? Today\'s Pick: \"The Shawshank Redemption\" — Two imprisoned men bond over several years, finding solace and eventual redempti...',1,'2026-06-08 13:00:00'),(9,5,8,NULL,'? Today\'s Pick: \"The Shawshank Redemption\" — Two imprisoned men bond over several years, finding solace and eventual redempti...',0,'2026-06-08 13:00:00'),(10,1,8,NULL,'? Today\'s Pick: \"The Shawshank Redemption\" — Two imprisoned men bond over several years, finding solace and eventual redemption through…',0,'2026-06-08 14:28:32'),(11,2,12,NULL,'? Today\'s Pick: \"The Godfather\" — The aging patriarch of an organized crime dynasty transfers control of his clandestine emp…',0,'2026-06-08 14:28:32'),(12,3,1,NULL,'? Today\'s Pick: \"Inception\" — A thief who steals corporate secrets through dream-sharing technology is given the inverse…',0,'2026-06-08 14:28:32'),(13,4,4,NULL,'? Today\'s Pick: \"Pulp Fiction\" — The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of …',1,'2026-06-08 14:28:32'),(14,5,7,NULL,'? Today\'s Pick: \"Fight Club\" — An insomniac office worker forms an underground fight club with a soap salesman.…',0,'2026-06-08 14:28:32'),(15,1,NULL,NULL,'? Welcome to CineVerdex! Your daily movie picks will appear here every morning.',0,'2026-06-08 14:28:32'),(16,2,NULL,NULL,'? Welcome to CineVerdex! Your daily movie picks will appear here every morning.',0,'2026-06-08 14:28:32'),(17,3,NULL,NULL,'? Welcome to CineVerdex! Your daily movie picks will appear here every morning.',0,'2026-06-08 14:28:32'),(18,4,NULL,NULL,'? Welcome to CineVerdex! Your daily movie picks will appear here every morning.',1,'2026-06-08 14:28:32'),(19,5,NULL,NULL,'? Welcome to CineVerdex! Your daily movie picks will appear here every morning.',0,'2026-06-08 14:28:32'),(20,1,NULL,NULL,'? New content has been added! Check out the latest top-rated movies in our collection.',0,'2026-06-08 14:28:32'),(21,2,NULL,NULL,'? New content has been added! Check out the latest top-rated movies in our collection.',0,'2026-06-08 14:28:32'),(22,3,NULL,NULL,'? New content has been added! Check out the latest top-rated movies in our collection.',0,'2026-06-08 14:28:32'),(23,4,NULL,NULL,'? New content has been added! Check out the latest top-rated movies in our collection.',1,'2026-06-08 14:28:32'),(24,5,NULL,NULL,'? New content has been added! Check out the latest top-rated movies in our collection.',0,'2026-06-08 14:28:32'),(25,1,8,NULL,'? Today\'s Pick: \"The Shawshank Redemption\" — Two imprisoned men bond over several years, finding solace and eventual redempti...',0,'2026-06-09 13:00:00'),(26,2,8,NULL,'? Today\'s Pick: \"The Shawshank Redemption\" — Two imprisoned men bond over several years, finding solace and eventual redempti...',0,'2026-06-09 13:00:00'),(27,3,8,NULL,'? Today\'s Pick: \"The Shawshank Redemption\" — Two imprisoned men bond over several years, finding solace and eventual redempti...',0,'2026-06-09 13:00:00'),(28,4,8,NULL,'? Today\'s Pick: \"The Shawshank Redemption\" — Two imprisoned men bond over several years, finding solace and eventual redempti...',0,'2026-06-09 13:00:00'),(29,5,8,NULL,'? Today\'s Pick: \"The Shawshank Redemption\" — Two imprisoned men bond over several years, finding solace and eventual redempti...',0,'2026-06-09 13:00:00');
/*!40000 ALTER TABLE `notifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recommendations`
--

DROP TABLE IF EXISTS `recommendations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recommendations` (
  `rec_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `movie_id` int DEFAULT NULL,
  `show_id` int DEFAULT NULL,
  `reason` text COLLATE utf8mb4_unicode_ci,
  `is_daily` tinyint(1) DEFAULT '0',
  `sent_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`rec_id`),
  KEY `movie_id` (`movie_id`),
  KEY `show_id` (`show_id`),
  KEY `idx_rec_user` (`user_id`),
  CONSTRAINT `recommendations_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE,
  CONSTRAINT `recommendations_ibfk_2` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`movie_id`) ON DELETE CASCADE,
  CONSTRAINT `recommendations_ibfk_3` FOREIGN KEY (`show_id`) REFERENCES `tv_shows` (`show_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recommendations`
--

LOCK TABLES `recommendations` WRITE;
/*!40000 ALTER TABLE `recommendations` DISABLE KEYS */;
INSERT INTO `recommendations` VALUES (1,1,8,NULL,'Picked for you based on top ratings and your taste. Rated 5.0/5.',1,'2026-06-08 13:00:00'),(2,2,8,NULL,'Picked for you based on top ratings and your taste. Rated 5.0/5.',1,'2026-06-08 13:00:00'),(3,3,8,NULL,'Picked for you based on top ratings and your taste. Rated 5.0/5.',1,'2026-06-08 13:00:00'),(4,4,8,NULL,'Picked for you based on top ratings and your taste. Rated 5.0/5.',1,'2026-06-08 13:00:00'),(5,5,8,NULL,'Picked for you based on top ratings and your taste. Rated 5.0/5.',1,'2026-06-08 13:00:00'),(6,1,8,NULL,'Top-rated pick personalised for you. Rated 5.0/5 ⭐',1,'2026-06-08 14:28:32'),(7,2,12,NULL,'Top-rated pick personalised for you. Rated 4.9/5 ⭐',1,'2026-06-08 14:28:32'),(8,3,1,NULL,'Top-rated pick personalised for you. Rated 4.8/5 ⭐',1,'2026-06-08 14:28:32'),(9,4,4,NULL,'Top-rated pick personalised for you. Rated 4.7/5 ⭐',1,'2026-06-08 14:28:32'),(10,5,7,NULL,'Top-rated pick personalised for you. Rated 4.7/5 ⭐',1,'2026-06-08 14:28:32'),(11,1,8,NULL,'Picked for you based on top ratings and your taste. Rated 5.0/5.',1,'2026-06-09 13:00:00'),(12,2,8,NULL,'Picked for you based on top ratings and your taste. Rated 5.0/5.',1,'2026-06-09 13:00:00'),(13,3,8,NULL,'Picked for you based on top ratings and your taste. Rated 5.0/5.',1,'2026-06-09 13:00:00'),(14,4,8,NULL,'Picked for you based on top ratings and your taste. Rated 5.0/5.',1,'2026-06-09 13:00:00'),(15,5,8,NULL,'Picked for you based on top ratings and your taste. Rated 5.0/5.',1,'2026-06-09 13:00:00');
/*!40000 ALTER TABLE `recommendations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reviews`
--

DROP TABLE IF EXISTS `reviews`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reviews` (
  `review_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `movie_id` int DEFAULT NULL,
  `show_id` int DEFAULT NULL,
  `rating` decimal(2,1) NOT NULL,
  `content` text COLLATE utf8mb4_unicode_ci,
  `contains_spoilers` tinyint(1) DEFAULT '0',
  `complete_reaction` tinyint(1) DEFAULT '0',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`review_id`),
  KEY `show_id` (`show_id`),
  KEY `idx_reviews_movie` (`movie_id`),
  KEY `idx_reviews_user` (`user_id`),
  CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE,
  CONSTRAINT `reviews_ibfk_2` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`movie_id`) ON DELETE CASCADE,
  CONSTRAINT `reviews_ibfk_3` FOREIGN KEY (`show_id`) REFERENCES `tv_shows` (`show_id`) ON DELETE CASCADE,
  CONSTRAINT `reviews_chk_1` CHECK ((`rating` between 0.5 and 5.0))
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reviews`
--

LOCK TABLES `reviews` WRITE;
/*!40000 ALTER TABLE `reviews` DISABLE KEYS */;
INSERT INTO `reviews` VALUES (1,4,8,NULL,5.0,'Movie was great, a little emotional and filled with the feeling hope. 10 on 10 must watch atleast once in life.',0,0,'2026-06-08 01:24:14','2026-06-08 01:24:14');
/*!40000 ALTER TABLE `reviews` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `screening_platforms`
--

DROP TABLE IF EXISTS `screening_platforms`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `screening_platforms` (
  `platform_id` int NOT NULL AUTO_INCREMENT,
  `movie_id` int NOT NULL,
  `platform_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `platform_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`platform_id`),
  KEY `movie_id` (`movie_id`),
  CONSTRAINT `screening_platforms_ibfk_1` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`movie_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `screening_platforms`
--

LOCK TABLES `screening_platforms` WRITE;
/*!40000 ALTER TABLE `screening_platforms` DISABLE KEYS */;
INSERT INTO `screening_platforms` VALUES (1,1,'Netflix','https://netflix.com'),(2,1,'Amazon Prime','https://primevideo.com'),(5,3,'Netflix','https://netflix.com'),(6,4,'Netflix','https://netflix.com'),(7,5,'Hulu','https://hulu.com'),(8,6,'HBO Max','https://hbomax.com'),(9,7,'Netflix','https://netflix.com'),(10,8,'Amazon Prime','https://primevideo.com'),(11,9,'Disney+','https://disneyplus.com'),(12,10,'Apple TV+','https://tv.apple.com'),(13,11,'Peacock','https://peacocktv.com'),(14,12,'Paramount+','https://paramountplus.com');
/*!40000 ALTER TABLE `screening_platforms` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `show_genres`
--

DROP TABLE IF EXISTS `show_genres`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `show_genres` (
  `show_id` int NOT NULL,
  `genre_id` int NOT NULL,
  PRIMARY KEY (`show_id`,`genre_id`),
  KEY `genre_id` (`genre_id`),
  CONSTRAINT `show_genres_ibfk_1` FOREIGN KEY (`show_id`) REFERENCES `tv_shows` (`show_id`) ON DELETE CASCADE,
  CONSTRAINT `show_genres_ibfk_2` FOREIGN KEY (`genre_id`) REFERENCES `genres` (`genre_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `show_genres`
--

LOCK TABLES `show_genres` WRITE;
/*!40000 ALTER TABLE `show_genres` DISABLE KEYS */;
INSERT INTO `show_genres` VALUES (2,2),(1,5),(4,5),(1,7),(2,7),(3,7),(4,7),(5,7),(6,7),(2,8),(3,9),(3,12),(1,13),(5,15),(6,15),(5,16),(6,16);
/*!40000 ALTER TABLE `show_genres` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `theaters`
--

DROP TABLE IF EXISTS `theaters`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `theaters` (
  `theater_id` int NOT NULL AUTO_INCREMENT,
  `movie_id` int NOT NULL,
  `name` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `location` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`theater_id`),
  KEY `movie_id` (`movie_id`),
  CONSTRAINT `theaters_ibfk_1` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`movie_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `theaters`
--

LOCK TABLES `theaters` WRITE;
/*!40000 ALTER TABLE `theaters` DISABLE KEYS */;
/*!40000 ALTER TABLE `theaters` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tv_shows`
--

DROP TABLE IF EXISTS `tv_shows`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tv_shows` (
  `show_id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `synopsis` text COLLATE utf8mb4_unicode_ci,
  `first_air_date` date DEFAULT NULL,
  `latest_episode` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `num_episodes` int DEFAULT '0',
  `total_seasons` int DEFAULT '0',
  `avg_episode_runtime` int DEFAULT NULL COMMENT 'in minutes',
  `poster_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `backdrop_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `avg_rating` decimal(3,1) DEFAULT '0.0',
  `total_votes` int DEFAULT '0',
  `added_by_admin` int DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`show_id`),
  KEY `added_by_admin` (`added_by_admin`),
  KEY `idx_tvshows_rating` (`avg_rating` DESC),
  CONSTRAINT `tv_shows_ibfk_1` FOREIGN KEY (`added_by_admin`) REFERENCES `admins` (`admin_id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tv_shows`
--

LOCK TABLES `tv_shows` WRITE;
/*!40000 ALTER TABLE `tv_shows` DISABLE KEYS */;
INSERT INTO `tv_shows` VALUES (1,'Breaking Bad','A high school chemistry teacher turned methamphetamine producer partners with a former student.','2008-01-20','Felina',62,5,47,'https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg','https://image.tmdb.org/t/p/original/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg',4.9,1300000,1,'2026-06-07 14:56:21'),(2,'Game of Thrones','Noble families wage war to claim the Iron Throne of the fictional continent of Westeros.','2011-04-17','The Iron Throne',73,8,60,'https://image.tmdb.org/t/p/w500/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg','https://image.tmdb.org/t/p/original/suopoADq0k8YZr4dQXcU6aQy5b3.jpg',4.7,1150000,1,'2026-06-07 14:56:21'),(3,'Stranger Things','A young boy disappears in a small Indiana town, exposing supernatural forces and government experiments.','2016-07-15','Chapter Nine: The Piggyback',34,4,51,'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg','https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYEQypROD7P.jpg',4.6,850000,1,'2026-06-07 14:56:21'),(4,'The Wire','The Baltimore drug scene, as seen through the eyes of drug dealers and law enforcement.','2002-06-02','-30-',60,5,58,'https://image.tmdb.org/t/p/w500/4lbclFySvugI51fwsyxBTOm4DqK.jpg','https://image.tmdb.org/t/p/original/nGy5oBOmxb5lH0OKGAMHZbPFp1a.jpg',4.8,680000,1,'2026-06-07 14:56:21'),(5,'The Crown','Follows the political rivalries and romance of Queen Elizabeth II\'s reign.','2016-11-04','Sleep, Dearie Sleep',60,6,58,'https://m.media-amazon.com/images/M/MV5BMjI0MTIyMzk1NV5BMl5BanBnXkFtZTgwMDkzNjMxMTI@._V1_.jpg','https://image.tmdb.org/t/p/original/1kALrT0rT31oHonShXE4YCQalBT.jpg',4.4,520000,1,'2026-06-07 14:56:21'),(6,'Chernobyl','The true story of one of the worst man-made catastrophes in history.','2019-05-06','Vichnaya Pamyat',5,1,65,'https://m.media-amazon.com/images/M/MV5BNzU0OTI4YTQtNGQ1ZS00ZjA4LTg3MTMtZjkyZWNjN2RiZDJmXkEyXkFqcGc@._V1_.jpg','https://image.tmdb.org/t/p/original/4rBD8yCZOvRGFX4q1NPJbgqBGsF.jpg',4.9,610000,1,'2026-06-07 14:56:21');
/*!40000 ALTER TABLE `tv_shows` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_achievements`
--

DROP TABLE IF EXISTS `user_achievements`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_achievements` (
  `user_id` int NOT NULL,
  `achievement_id` int NOT NULL,
  `movie_id` int DEFAULT NULL,
  `earned_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`,`achievement_id`),
  KEY `achievement_id` (`achievement_id`),
  KEY `movie_id` (`movie_id`),
  CONSTRAINT `user_achievements_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE,
  CONSTRAINT `user_achievements_ibfk_2` FOREIGN KEY (`achievement_id`) REFERENCES `achievements` (`achievement_id`) ON DELETE CASCADE,
  CONSTRAINT `user_achievements_ibfk_3` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`movie_id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_achievements`
--

LOCK TABLES `user_achievements` WRITE;
/*!40000 ALTER TABLE `user_achievements` DISABLE KEYS */;
INSERT INTO `user_achievements` VALUES (4,1,NULL,'2026-06-08 01:14:47'),(4,5,NULL,'2026-06-08 01:24:14'),(4,7,NULL,'2026-06-08 01:14:47'),(5,1,NULL,'2026-06-08 11:29:34');
/*!40000 ALTER TABLE `user_achievements` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_genre_interests`
--

DROP TABLE IF EXISTS `user_genre_interests`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_genre_interests` (
  `user_id` int NOT NULL,
  `genre_id` int NOT NULL,
  PRIMARY KEY (`user_id`,`genre_id`),
  KEY `genre_id` (`genre_id`),
  CONSTRAINT `user_genre_interests_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE,
  CONSTRAINT `user_genre_interests_ibfk_2` FOREIGN KEY (`genre_id`) REFERENCES `genres` (`genre_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_genre_interests`
--

LOCK TABLES `user_genre_interests` WRITE;
/*!40000 ALTER TABLE `user_genre_interests` DISABLE KEYS */;
INSERT INTO `user_genre_interests` VALUES (4,3),(4,4),(4,5),(4,7),(4,10),(4,12),(4,14),(4,16),(4,17),(4,19);
/*!40000 ALTER TABLE `user_genre_interests` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `user_id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `bio` text COLLATE utf8mb4_unicode_ci,
  `profile_picture` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT 'https://api.dicebear.com/7.x/avataaars/svg?seed=default',
  `account_status` enum('active','suspended','banned') COLLATE utf8mb4_unicode_ci DEFAULT 'active',
  `preferred_language` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT 'English',
  `push_notifications` tinyint(1) DEFAULT '1',
  `email_notifications` tinyint(1) DEFAULT '1',
  `last_active` datetime DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'john_doe','john@example.com','$2b$10$/0aYQPpJWq/8X1tvccbriOQ50E.ArAF5kzfU/2lzW2MThaa2YyZUy','John Doe','Movie enthusiast and occasional critic.','https://api.dicebear.com/7.x/avataaars/svg?seed=john','active','English',1,1,NULL,'2026-06-07 14:56:21'),(2,'jane_smith','jane@example.com','$2b$10$MhZ7S6kEZxQT1uJ3Lj61xOCymmgm46ffE1CLW9KITNwYo2Ub.jRa.','Jane Smith','I watch everything from Bollywood to arthouse cinema.','https://api.dicebear.com/7.x/avataaars/svg?seed=jane','active','English',1,1,NULL,'2026-06-07 14:56:21'),(3,'film_geek99','filmgeek@example.com','$2b$10$4uGnbh.YZjH0DhFoPqemCuDoHUnpp/zp2XN3XJCQ3cehqibhFTINO','Alex Chen','IMDB Top 250 completionist. Nolan fanboy.','https://api.dicebear.com/7.x/avataaars/svg?seed=alex','active','English',1,1,NULL,'2026-06-07 14:56:21'),(4,'abdullah_tariq','muhammadabdullahtariq@gmail.com','$2b$10$PriEmKtY/Ri6F1zKFuH2BOlzt3kq6OpXvp1LTSM.w4V1JclJHefdi','Abdullah Tariq',NULL,'https://api.dicebear.com/7.x/avataaars/svg?seed=abdullah_tariq','active','English',1,1,'2026-06-08 15:02:34','2026-06-08 01:14:47'),(5,'its.tayyab','its.tayyabofficial@gmail.com','$2b$10$QXHJqO1TCK2spyEaSCcizexg403PlDsCAgigrZvwkk2jc/3IWxmMq','M Tayyab Amin',NULL,'https://api.dicebear.com/7.x/avataaars/svg?seed=its.tayyab','active','English',1,1,NULL,'2026-06-08 11:29:34');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `watchlists`
--

DROP TABLE IF EXISTS `watchlists`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `watchlists` (
  `watchlist_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `movie_id` int DEFAULT NULL,
  `show_id` int DEFAULT NULL,
  `watch_status` enum('plan_to_watch','watching','completed','dropped') COLLATE utf8mb4_unicode_ci DEFAULT 'plan_to_watch',
  `added_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`watchlist_id`),
  KEY `movie_id` (`movie_id`),
  KEY `show_id` (`show_id`),
  KEY `idx_watchlist_user` (`user_id`),
  CONSTRAINT `watchlists_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE,
  CONSTRAINT `watchlists_ibfk_2` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`movie_id`) ON DELETE CASCADE,
  CONSTRAINT `watchlists_ibfk_3` FOREIGN KEY (`show_id`) REFERENCES `tv_shows` (`show_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `watchlists`
--

LOCK TABLES `watchlists` WRITE;
/*!40000 ALTER TABLE `watchlists` DISABLE KEYS */;
INSERT INTO `watchlists` VALUES (1,4,12,NULL,'plan_to_watch','2026-06-08 01:15:41');
/*!40000 ALTER TABLE `watchlists` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-06-25 10:10:00
