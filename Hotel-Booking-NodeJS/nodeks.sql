CREATE DATABASE  IF NOT EXISTS `nodeks` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `nodeks`;
-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: localhost    Database: nodeks
-- ------------------------------------------------------
-- Server version	8.0.41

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
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admins` (
  `adminID` varchar(255) NOT NULL,
  `username` varchar(255) NOT NULL,
  `fullName` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `gender` varchar(255) DEFAULT NULL,
  `createdAt` datetime DEFAULT NULL,
  `updatedAt` datetime DEFAULT NULL,
  PRIMARY KEY (`adminID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES ('1','admin','admin','admin','01923193','1',NULL,NULL);
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bills`
--

DROP TABLE IF EXISTS `bills`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bills` (
  `billID` varchar(255) NOT NULL,
  `customerID` varchar(255) NOT NULL,
  `roomID` varchar(255) NOT NULL,
  `voucher_id` varchar(255) NOT NULL,
  `checkin` datetime DEFAULT NULL,
  `checkout` datetime DEFAULT NULL,
  `totalMoney` varchar(255) DEFAULT NULL,
  `payment` varchar(255) DEFAULT NULL,
  `createdAt` datetime DEFAULT NULL,
  `updatedAt` datetime DEFAULT NULL,
  `bookingId` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`billID`),
  KEY `fkbooking` (`bookingId`),
  CONSTRAINT `fkbooking` FOREIGN KEY (`bookingId`) REFERENCES `bookings` (`bookingID`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bills`
--

LOCK TABLES `bills` WRITE;
/*!40000 ALTER TABLE `bills` DISABLE KEYS */;
INSERT INTO `bills` VALUES ('n_ZRWdC7t8','ZUULEOk1dR','3TFfQNrUDP','Không có','2025-03-20 00:00:00','2025-03-21 00:00:00','1.000.000.000 VND','trực tiếp','2025-03-19 09:59:05','2025-03-19 09:59:05','xOqoVgAwRV'),('pBZBzWam3q','g2DevY63To','3TFfQNrUDP','Không có','2025-03-27 00:00:00','2025-03-28 00:00:00','1.000.000.000 VND','trực tiếp','2025-03-19 09:58:13','2025-03-19 09:58:13','iV2yBI7flG');
/*!40000 ALTER TABLE `bills` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bookings`
--

DROP TABLE IF EXISTS `bookings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bookings` (
  `bookingID` varchar(255) NOT NULL,
  `roomID` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  `checkin` datetime DEFAULT NULL,
  `checkout` datetime DEFAULT NULL,
  `createdAt` datetime DEFAULT NULL,
  `updatedAt` datetime DEFAULT NULL,
  `username` varchar(45) DEFAULT NULL,
  `discount` varchar(45) DEFAULT NULL,
  `total` varchar(45) DEFAULT NULL,
  `voucher_id` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`bookingID`),
  KEY `fk_voucher` (`voucher_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bookings`
--

LOCK TABLES `bookings` WRITE;
/*!40000 ALTER TABLE `bookings` DISABLE KEYS */;
INSERT INTO `bookings` VALUES ('FLCk6eeN08','3TFfQNrUDP','hủy','2025-03-21 00:00:00','2025-03-22 00:00:00','2025-03-19 09:59:40','2025-03-19 09:59:46','nva','0','1.000.000.000 VND',NULL),('iV2yBI7flG','3TFfQNrUDP','đã trả phòng và thanh toán','2025-03-27 00:00:00','2025-03-28 00:00:00','2025-03-19 09:57:02','2025-03-19 09:58:13','Đặt trực tiếp OJucBScAjv','0','1.000.000.000 VND','Không có'),('xOqoVgAwRV','3TFfQNrUDP','đã trả phòng và thanh toán','2025-03-20 00:00:00','2025-03-21 00:00:00','2025-03-19 09:58:56','2025-03-19 09:59:05','Đặt trực tiếp e59i1qZndH','0','1.000.000.000 VND','Không có');
/*!40000 ALTER TABLE `bookings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `customers`
--

DROP TABLE IF EXISTS `customers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `customers` (
  `customerID` varchar(255) NOT NULL,
  `username` varchar(255) NOT NULL,
  `fullName` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `gender` varchar(255) DEFAULT NULL,
  `createdAt` datetime DEFAULT NULL,
  `updatedAt` datetime DEFAULT NULL,
  PRIMARY KEY (`customerID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `customers`
--

LOCK TABLES `customers` WRITE;
/*!40000 ALTER TABLE `customers` DISABLE KEYS */;
INSERT INTO `customers` VALUES ('g2DevY63To','Đặt trực tiếp OJucBScAjv','Lâm T Y','lty@gmail.com','0912345678',NULL,'2025-03-19 09:57:02','2025-03-19 09:57:02'),('l0__yICrW7','Đặt trực tiếp wyqJ5D7kf7','Nguyễn Văn A','nva@gmail.com','0912345678',NULL,'2025-03-19 09:38:16','2025-03-19 09:38:16'),('m912d3G3xd','Đặt trực tiếp YP7v3C_R2m','Nguyễn Văn A','nva@gmail.com','0912345678',NULL,'2025-03-19 09:39:38','2025-03-19 09:39:38'),('mMPt8JBjmC','nva','nva','nva@gmail.com','0912312312','Nam','2025-03-19 07:45:36','2025-03-19 07:45:36'),('THjqPcuZWM','Đặt trực tiếp yAknwVLFXV','Lâm Thị B','ltb@gmail.com','0912312311',NULL,'2025-03-19 09:51:07','2025-03-19 09:51:07'),('YB8piY8yLX','Đặt trực tiếp dN9HxYpFfo','Lâm T Y','lty@gmail.com','0912345678',NULL,'2025-03-19 09:55:29','2025-03-19 09:55:29'),('YuMNLDhwoU','Đặt trực tiếp ODiXyBFDhg','Lâm Văn F','lvf@gmail.com','0912345677',NULL,'2025-03-19 09:54:16','2025-03-19 09:54:16'),('ZUULEOk1dR','Đặt trực tiếp e59i1qZndH','LOI','loi@gmail.com','0912346777',NULL,'2025-03-19 09:58:56','2025-03-19 09:58:56');
/*!40000 ALTER TABLE `customers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `images`
--

DROP TABLE IF EXISTS `images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `images` (
  `imageID` varchar(255) NOT NULL,
  `typeID` varchar(255) NOT NULL,
  `url` varchar(255) DEFAULT NULL,
  `createdAt` datetime DEFAULT NULL,
  `updatedAt` datetime DEFAULT NULL,
  PRIMARY KEY (`imageID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `images`
--

LOCK TABLES `images` WRITE;
/*!40000 ALTER TABLE `images` DISABLE KEYS */;
INSERT INTO `images` VALUES ('1','1','https://dyf.vn/wp-content/uploads/2021/10/phong-don-la-gi-tieu-chuan-cach-phan-loai-va-goi-ten_6172694cf3073.jpeg',NULL,NULL),('10','2','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWGUZUM33d4YysB_fD2bi5N6x2AnZvDNwa4Q&s',NULL,NULL),('2','2','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWGUZUM33d4YysB_fD2bi5N6x2AnZvDNwa4Q&s',NULL,NULL),('3','1','https://dyf.vn/wp-content/uploads/2021/10/phong-don-la-gi-tieu-chuan-cach-phan-loai-va-goi-ten_6172694cf3073.jpeg',NULL,NULL),('4','1','https://dyf.vn/wp-content/uploads/2021/10/phong-don-la-gi-tieu-chuan-cach-phan-loai-va-goi-ten_6172694cf3073.jpeg',NULL,NULL),('5','1','https://dyf.vn/wp-content/uploads/2021/10/phong-don-la-gi-tieu-chuan-cach-phan-loai-va-goi-ten_6172694cf3073.jpeg',NULL,NULL),('6','1','https://dyf.vn/wp-content/uploads/2021/10/phong-don-la-gi-tieu-chuan-cach-phan-loai-va-goi-ten_6172694cf3073.jpeg',NULL,NULL),('7','2','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWGUZUM33d4YysB_fD2bi5N6x2AnZvDNwa4Q&s',NULL,NULL),('8','2','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWGUZUM33d4YysB_fD2bi5N6x2AnZvDNwa4Q&s',NULL,NULL),('9','2','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWGUZUM33d4YysB_fD2bi5N6x2AnZvDNwa4Q&s',NULL,NULL);
/*!40000 ALTER TABLE `images` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `rooms`
--

DROP TABLE IF EXISTS `rooms`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `rooms` (
  `roomID` varchar(255) NOT NULL,
  `typeID` varchar(255) NOT NULL,
  `floor` int DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  `checkin` datetime DEFAULT NULL,
  `checkout` datetime DEFAULT NULL,
  `createdAt` datetime DEFAULT NULL,
  `updatedAt` datetime DEFAULT NULL,
  PRIMARY KEY (`roomID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `rooms`
--

LOCK TABLES `rooms` WRITE;
/*!40000 ALTER TABLE `rooms` DISABLE KEYS */;
INSERT INTO `rooms` VALUES ('-Kpwa-LR-T','2',2,'trống',NULL,NULL,NULL,NULL),('3TFfQNrUDP','1',1,'đã đặt',NULL,NULL,NULL,NULL),('DDFGM9KlaU','2',2,'trống',NULL,NULL,NULL,NULL),('OOf75oCCK4','1',1,'trống',NULL,NULL,NULL,NULL);
/*!40000 ALTER TABLE `rooms` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sequelizemeta`
--

DROP TABLE IF EXISTS `sequelizemeta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sequelizemeta` (
  `name` varchar(255) COLLATE utf8mb3_unicode_ci NOT NULL,
  PRIMARY KEY (`name`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sequelizemeta`
--

LOCK TABLES `sequelizemeta` WRITE;
/*!40000 ALTER TABLE `sequelizemeta` DISABLE KEYS */;
INSERT INTO `sequelizemeta` VALUES ('admin-migration.js'),('bill-migration.js'),('booking.js'),('customer-migration.js'),('image.js'),('phong.js'),('type.js'),('user-migration.js'),('voucher-migrations.js');
/*!40000 ALTER TABLE `sequelizemeta` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `types`
--

DROP TABLE IF EXISTS `types`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `types` (
  `typeID` varchar(255) NOT NULL,
  `nameType` varchar(255) DEFAULT NULL,
  `price` int DEFAULT NULL,
  `adult` int DEFAULT NULL,
  `children` int DEFAULT NULL,
  `bed` varchar(255) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `view` varchar(255) DEFAULT NULL,
  `createdAt` datetime DEFAULT NULL,
  `updatedAt` datetime DEFAULT NULL,
  PRIMARY KEY (`typeID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `types`
--

LOCK TABLES `types` WRITE;
/*!40000 ALTER TABLE `types` DISABLE KEYS */;
INSERT INTO `types` VALUES ('1','Đơn',1000000,1,1,'1','Phòng đơn','1',NULL,NULL),('2','Đôi',200000,2,2,'2','Phòng đôi','2',NULL,NULL);
/*!40000 ALTER TABLE `types` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `username` varchar(255) NOT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` varchar(255) DEFAULT NULL,
  `createdAt` datetime DEFAULT NULL,
  `updatedAt` datetime DEFAULT NULL,
  PRIMARY KEY (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES ('admin','123','admin',NULL,NULL),('Đặt trực tiếp dN9HxYpFfo','12345','customer','2025-03-19 09:55:29','2025-03-19 09:55:29'),('Đặt trực tiếp e59i1qZndH','12345','customer','2025-03-19 09:58:56','2025-03-19 09:58:56'),('Đặt trực tiếp ODiXyBFDhg','12345','customer','2025-03-19 09:54:16','2025-03-19 09:54:16'),('Đặt trực tiếp OJucBScAjv','12345','customer','2025-03-19 09:57:02','2025-03-19 09:57:02'),('Đặt trực tiếp wyqJ5D7kf7','12345','customer','2025-03-19 09:38:16','2025-03-19 09:38:16'),('Đặt trực tiếp yAknwVLFXV','12345','customer','2025-03-19 09:51:07','2025-03-19 09:51:07'),('Đặt trực tiếp YP7v3C_R2m','12345','customer','2025-03-19 09:39:38','2025-03-19 09:39:38'),('nva','123','customer','2025-03-19 07:45:36','2025-03-19 07:45:36');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vouchers`
--

DROP TABLE IF EXISTS `vouchers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `vouchers` (
  `voucher_id` varchar(255) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `discount` int DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  `quantity` int DEFAULT NULL,
  `date_exprire` datetime DEFAULT NULL,
  `createdAt` datetime DEFAULT NULL,
  `updatedAt` datetime DEFAULT NULL,
  PRIMARY KEY (`voucher_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vouchers`
--

LOCK TABLES `vouchers` WRITE;
/*!40000 ALTER TABLE `vouchers` DISABLE KEYS */;
/*!40000 ALTER TABLE `vouchers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping events for database 'nodeks'
--

--
-- Dumping routines for database 'nodeks'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-04-23 15:21:11
