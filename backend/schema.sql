-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 08, 2026 at 05:42 PM
-- Server version: 10.11.16-MariaDB
-- PHP Version: 8.5.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `scanvault`
--

-- --------------------------------------------------------

--
-- Table structure for table `admin_users`
--

CREATE TABLE `admin_users` (
  `id` int(10) UNSIGNED NOT NULL,
  `username` varchar(60) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `display_name` varchar(120) DEFAULT NULL,
  `must_change_password` tinyint(1) NOT NULL DEFAULT 0,
  `last_login_at` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `admin_users`
--

INSERT INTO `admin_users` (`id`, `username`, `password_hash`, `display_name`, `must_change_password`, `last_login_at`, `created_at`) VALUES
(1, 'admin', '$2y$12$iqbShDY81oCyN.fzuJSJiOdjXclTa/aFAKkoV0jSX7p84ifGb2Vta', 'Administrator', 1, '2026-12-08 22:01:18', '2026-12-07 15:27:28');

-- --------------------------------------------------------

--
-- Table structure for table `contact_messages`
--

CREATE TABLE `contact_messages` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(120) NOT NULL,
  `email` varchar(180) NOT NULL,
  `phone` varchar(40) DEFAULT NULL,
  `subject` varchar(180) DEFAULT NULL,
  `message` text NOT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT 0,
  `ip_address` varchar(45) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `contact_messages`
--

INSERT INTO `contact_messages` (`id`, `name`, `email`, `phone`, `subject`, `message`, `is_read`, `ip_address`, `created_at`) VALUES
(7, 'patel', 'sdfs@gmail.com', '1249503059', 'General enquiry', 'hi i am for inquiry i gisdf', 1, '127.0.0.1', '2026-12-08 11:47:00');

-- --------------------------------------------------------

--
-- Table structure for table `images`
--

CREATE TABLE `images` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `original_name` varchar(255) NOT NULL,
  `stored_name` varchar(80) NOT NULL,
  `mime_type` varchar(50) NOT NULL,
  `file_size` int(10) UNSIGNED NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `title` varchar(255) DEFAULT NULL,
  `alt_text` varchar(255) DEFAULT NULL,
  `is_visible` tinyint(1) NOT NULL DEFAULT 1,
  `sort_order` int(11) NOT NULL DEFAULT 0,
  `url` varchar(1000) DEFAULT NULL,
  `category` varchar(20) NOT NULL DEFAULT 'other'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `images`
--

INSERT INTO `images` (`id`, `original_name`, `stored_name`, `mime_type`, `file_size`, `created_at`, `title`, `alt_text`, `is_visible`, `sort_order`, `url`, `category`) VALUES
(12, 'admin-assign-user-company.jpeg', '441fcdb5b84e6da1ca272d1f1d041951.jpg', 'image/jpeg', 85876, '2026-12-08 06:33:40', 'Assign a user to a company', 'Admin form for assigning a user to a company', 1, 70, NULL, 'admin'),
(13, 'admin-create-manager-filled.jpeg', '536bb477eb2070324ba91a940715a483.jpg', 'image/jpeg', 113989, '2026-12-08 06:33:40', 'Create a manager account', 'Admin form for creating a manager account', 1, 80, NULL, 'admin'),
(14, 'admin-create-user-form.jpeg', 'a160d6ab8adaece6b4c634d9dce3d22e.jpg', 'image/jpeg', 107399, '2026-12-08 06:33:40', 'Create a user account', 'Admin form for creating a user account', 1, 90, NULL, 'admin'),
(15, 'admin-creation-limit-reached.jpeg', '708110171b442c47039cf845ee162600.jpg', 'image/jpeg', 114017, '2026-12-08 06:33:40', 'Creation limit reached', 'Message shown when the creation limit is reached', 1, 100, NULL, 'admin'),
(16, 'admin-dashboard-usage.jpeg', 'befc529d8e0f8dad9a163a315b66471c.jpg', 'image/jpeg', 95834, '2026-12-08 06:33:40', 'Admin dashboard overview', 'Admin dashboard with usage and remaining capacity', 1, 110, NULL, 'admin'),
(17, 'admin-manager-list.jpeg', 'be22615f5823056e98bb70a034e279ad.jpg', 'image/jpeg', 97227, '2026-12-08 06:33:40', 'Manager list', 'List of managers in the admin panel', 1, 120, NULL, 'admin'),
(18, 'admin-user-photos.jpeg', '49498af83cc667c52576debfb8628392.jpg', 'image/jpeg', 100931, '2026-12-08 06:33:40', 'User photo library', 'Photos uploaded by a user', 1, 130, NULL, 'admin'),
(19, 'mobile-batch-selection.jpeg', 'cd60bbc2749800b3292fb99115dbc731.jpg', 'image/jpeg', 43709, '2026-12-08 06:33:40', 'Batch selection', 'Selecting several photos in the mobile app', 1, 10, NULL, 'mobile'),
(20, 'mobile-create-subfolder.jpeg', '7361651f820ff0dfc63f9225f2862a2c.jpg', 'image/jpeg', 47679, '2026-12-08 06:33:40', 'Create a subfolder', 'Creating a subfolder in the mobile app', 1, 20, NULL, 'mobile'),
(21, 'mobile-folder-list.jpeg', 'fc4bafa084bc637aab22877744571338.jpg', 'image/jpeg', 195040, '2026-12-08 06:33:40', 'Folder list', 'Folder list in the mobile app', 1, 30, NULL, 'mobile'),
(22, 'mobile-login-screen.jpeg', 'd692a3938d695360e848fb0e7e0a154c.jpg', 'image/jpeg', 152470, '2026-12-08 06:33:40', 'Mobile sign-in', 'Sign-in screen of the mobile app', 1, 40, NULL, 'mobile'),
(23, 'mobile-upload-confirmation.jpeg', '81eef329f13851aa877507ec7e10b2e8.jpg', 'image/jpeg', 199244, '2026-12-08 06:33:40', 'Upload confirmation', 'Confirmation dialog after uploading photos', 1, 50, NULL, 'mobile'),
(24, 'mobile-welcome-screen.jpeg', '78f548bdf0c2a4b792d0e56982fd76f3.jpg', 'image/jpeg', 166359, '2026-12-08 06:33:40', 'Welcome screen', 'Welcome screen of the mobile app', 1, 60, NULL, 'mobile');

-- --------------------------------------------------------

--
-- Table structure for table `site_settings`
--

CREATE TABLE `site_settings` (
  `setting_key` varchar(60) NOT NULL,
  `setting_value` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `site_settings`
--

INSERT INTO `site_settings` (`setting_key`, `setting_value`) VALUES
('contact_address', ''),
('contact_email', 'info@techstrota.com'),
('contact_phone', ''),
('site_intro', 'Images uploaded through the PHP form appear here.'),
('site_name', 'ScanVault'),
('site_tagline', 'Uploaded images'),
('company_name', 'TechStrota');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admin_users`
--
ALTER TABLE `admin_users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_admin_username` (`username`);

--
-- Indexes for table `contact_messages`
--
ALTER TABLE `contact_messages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_messages_read` (`is_read`,`created_at`);

--
-- Indexes for table `images`
--
ALTER TABLE `images`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_images_stored_name` (`stored_name`);

--
-- Indexes for table `site_settings`
--
ALTER TABLE `site_settings`
  ADD PRIMARY KEY (`setting_key`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admin_users`
--
ALTER TABLE `admin_users`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `contact_messages`
--
ALTER TABLE `contact_messages`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `images`
--
ALTER TABLE `images`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
