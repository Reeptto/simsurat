-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Jul 03, 2026 at 07:02 AM
-- Server version: 8.0.30
-- PHP Version: 8.2.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `simsurat`
--

-- --------------------------------------------------------

--
-- Table structure for table `bidang`
--

CREATE TABLE `bidang` (
  `id` bigint UNSIGNED NOT NULL,
  `nama_bidang` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kode_bidang` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `bidang`
--

INSERT INTO `bidang` (`id`, `nama_bidang`, `kode_bidang`, `created_at`, `updated_at`) VALUES
(1, 'Umum Kepegawaian', 'Umpeg', '2026-05-24 06:18:03', '2026-06-09 06:30:56'),
(2, 'Keuangan', 'Keuangan', '2026-05-24 06:18:03', '2026-06-09 06:30:15'),
(3, 'Program Dan Pelaporan', 'Propel', '2026-05-24 06:18:03', '2026-06-09 06:30:44'),
(4, 'Pendidikan Dasar', 'Pendas', '2026-05-24 06:18:03', '2026-06-09 06:30:00'),
(6, 'Dinas Pendidikan dan Kebudayaan', 'Disdikbud', '2026-06-09 06:29:47', '2026-06-09 06:29:47'),
(7, 'Pendidikan Anak Usia Dini dan Pendidikan Masyarakat', 'Paud/Dikmas', '2026-06-16 05:54:06', '2026-06-16 05:54:06');

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `disposisi`
--

CREATE TABLE `disposisi` (
  `id` bigint UNSIGNED NOT NULL,
  `surat_masuk_id` bigint UNSIGNED NOT NULL,
  `from_user_id` bigint UNSIGNED NOT NULL,
  `to_user_id` bigint UNSIGNED NOT NULL,
  `pic_user_id` bigint UNSIGNED DEFAULT NULL,
  `bidang_id` bigint UNSIGNED DEFAULT NULL,
  `catatan_arahan` text COLLATE utf8mb4_unicode_ci,
  `tgl_disposisi` datetime NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `disposisi`
--

INSERT INTO `disposisi` (`id`, `surat_masuk_id`, `from_user_id`, `to_user_id`, `pic_user_id`, `bidang_id`, `catatan_arahan`, `tgl_disposisi`, `created_at`, `updated_at`, `is_read`) VALUES
(1, 1, 6, 3, NULL, 4, 'Sampaikan kepada pihak yang bersangkutan', '2026-06-10 15:55:46', '2026-06-10 08:55:46', '2026-06-10 08:55:46', 0),
(2, 1, 6, 4, NULL, 4, 'Sampaikan kepada pihak yang bersangkutan', '2026-06-10 15:55:46', '2026-06-10 08:55:46', '2026-06-10 08:55:46', 0),
(3, 1, 6, 8, NULL, 4, 'Sampaikan kepada pihak yang bersangkutan', '2026-06-10 15:55:46', '2026-06-10 08:55:46', '2026-06-10 08:55:46', 0),
(4, 1, 6, 9, NULL, 4, 'Sampaikan kepada pihak yang bersangkutan', '2026-06-10 15:55:46', '2026-06-10 08:55:46', '2026-06-10 08:55:46', 0),
(5, 2, 6, 3, NULL, 4, 'Tindak lanjuti dan koordinasi', '2026-06-18 16:07:08', '2026-06-18 09:07:08', '2026-06-18 09:07:08', 0),
(6, 2, 6, 4, NULL, 4, 'Tindak lanjuti dan koordinasi', '2026-06-18 16:07:08', '2026-06-18 09:07:08', '2026-06-18 09:07:08', 0),
(7, 2, 6, 8, NULL, 4, 'Tindak lanjuti dan koordinasi', '2026-06-18 16:07:08', '2026-06-18 09:07:08', '2026-06-18 09:07:08', 0),
(8, 2, 6, 9, NULL, 4, 'Tindak lanjuti dan koordinasi', '2026-06-18 16:07:08', '2026-06-18 09:07:08', '2026-06-18 09:07:08', 0),
(9, 3, 6, 3, NULL, 4, 'Koordinasikan Dengan pihak terkait!!', '2026-06-19 02:04:58', '2026-06-18 19:04:58', '2026-06-18 19:04:58', 0),
(10, 3, 6, 4, NULL, 4, 'Koordinasikan Dengan pihak terkait!!', '2026-06-19 02:04:58', '2026-06-18 19:04:58', '2026-06-18 19:04:58', 0),
(11, 3, 6, 8, NULL, 4, 'Koordinasikan Dengan pihak terkait!!', '2026-06-19 02:04:58', '2026-06-18 19:04:58', '2026-06-18 19:04:58', 0),
(12, 3, 6, 9, NULL, 4, 'Koordinasikan Dengan pihak terkait!!', '2026-06-19 02:04:58', '2026-06-18 19:04:58', '2026-06-18 19:04:58', 0),
(13, 4, 6, 3, NULL, 4, 'Tindak Lanjuti!!', '2026-06-25 07:16:56', '2026-06-25 00:16:56', '2026-06-25 00:16:56', 0),
(14, 4, 6, 4, NULL, 4, 'Tindak Lanjuti!!', '2026-06-25 07:16:56', '2026-06-25 00:16:56', '2026-06-25 00:16:56', 0),
(15, 4, 6, 8, NULL, 4, 'Tindak Lanjuti!!', '2026-06-25 07:16:56', '2026-06-25 00:16:56', '2026-06-25 00:16:56', 0),
(16, 4, 6, 9, NULL, 4, 'Tindak Lanjuti!!', '2026-06-25 07:16:56', '2026-06-25 00:16:56', '2026-06-25 00:16:56', 0);

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` tinyint UNSIGNED NOT NULL,
  `reserved_at` int UNSIGNED DEFAULT NULL,
  `available_at` int UNSIGNED NOT NULL,
  `created_at` int UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `klasifikasi_surat`
--

CREATE TABLE `klasifikasi_surat` (
  `id` bigint UNSIGNED NOT NULL,
  `kode` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama_klasifikasi` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `keterangan` text COLLATE utf8mb4_unicode_ci,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `klasifikasi_surat`
--

INSERT INTO `klasifikasi_surat` (`id`, `kode`, `nama_klasifikasi`, `keterangan`, `is_active`, `created_at`, `updated_at`) VALUES
(1, '400.1', 'Pendidikan', 'Urusan Pendidikan', 1, '2026-06-09 06:57:19', '2026-06-09 06:57:19'),
(2, '400.10', 'Hubungan Masyarakat', 'Urusan Hubungan Masyarakat', 1, '2026-06-09 06:57:19', '2026-06-09 06:57:19'),
(3, '000.6.3', 'Pengelolaan Arsip Dinamis', 'Urusan Pengelolaan Arsip Dinamis', 1, '2026-06-09 06:57:19', '2026-06-09 06:57:19'),
(4, '000.2.5', 'Rapat Pimpinan', 'Urusan Rapat Pimpinan', 1, '2026-06-09 06:57:19', '2026-06-09 06:57:19'),
(5, '800', 'Kepegawaian', 'Urusan Kepegawaian', 1, '2026-06-09 06:57:19', '2026-06-09 06:57:19'),
(6, '800.1.11.1', 'Administrasi Kepegawaian', 'Urusan Administrasi Kepegawaian', 1, '2026-06-09 06:57:19', '2026-06-09 06:57:19'),
(7, '900', 'Keuangan', 'Urusan keuangan', 1, '2026-06-09 06:57:19', '2026-06-10 08:54:02');

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int UNSIGNED NOT NULL,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_05_24_121602_create_bidang_table', 1),
(5, '2026_05_24_123347_add_bidang_to_users_table', 1),
(6, '2026_05_24_130750_create_surat_masuk_table', 1),
(7, '2026_05_24_131208_create_disposisi_table', 1),
(8, '2026_05_24_131335_create_tindak_lanjut_table', 1),
(9, '2026_05_24_131438_create_surat_keluar_table', 1),
(10, '2026_05_29_130055_add_status_is_read_to_disposisi_table', 2),
(11, '2026_05_29_130221_add_status_to_tindak_lanjut_table', 2),
(12, '2026_05_29_143313_add_bidang_id_to_disposisi_table', 3),
(13, '2026_05_30_144958_add_is_archived_to_disposisi_table', 4),
(14, '2026_05_31_132520_add_pic_user_id_to_disposisi_table', 4),
(15, '2026_05_31_133941_add_pic_user_id_to_surat_masuk_table', 5),
(16, '2026_06_02_112818_alter_surat_keluar_table_add_workflow_fields', 6),
(17, '2026_06_02_124621_alter_surat_keluar_table_for_approval_flow', 7),
(18, '2026_06_09_135620_create_klasifikasi_surat_table', 8),
(19, '2026_06_09_135635_alter_surat_keluar_table_for_final_flow', 8),
(20, '2026_06_09_155513_add_tanggal_and_tipe_to_surat_keluar_table', 9),
(21, '2026_06_10_124000_add_content_fields_to_surat_keluar_table', 10),
(22, '2026_06_10_130000_add_asal_surat_to_surat_keluar_table', 11),
(23, '2026_06_15_033315_add_profile_photo_to_users_table', 12),
(24, '2026_06_15_034152_add_jabatan_asn_to_users_table', 13),
(25, '2026_06_25_142544_add_upload_fields_to_surat_keluar_table', 14),
(26, '2026_07_01_030045_add_asal_surat_fields_to_surat_keluar_table', 15),
(27, '2026_07_01_031757_add_stamp_fields_to_surat_keluar_table', 16),
(28, '2026_07_01_032232_drop_unused_form_fields_from_surat_keluar_table', 17);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('JFOOmX6s5WzkzvMw0Vtbl4M5lHJoyppXgOhUlWzL', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36 Edg/149.0.0.0', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiYWJ3Y2lscUFjYW1hUTdPNFNLeFc1bkVudHVDd09LUTRDRDU5aHRUeCI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6Mjc6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMC9sb2dpbiI7czo1OiJyb3V0ZSI7czo1OiJsb2dpbiI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1783060343),
('XHh0S9lEahz4hxV0Y1gJPSPdl3W4gPr6DRhvF4gc', 5, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36 Edg/149.0.0.0', 'YTo0OntzOjY6Il90b2tlbiI7czo0MDoieUxCeVlTYmlsN1Qyamw2WDRJTkF2WjBOTVJwbE1vcGd5REQyMDBkNSI7czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319czo1MDoibG9naW5fd2ViXzU5YmEzNmFkZGMyYjJmOTQwMTU4MGYwMTRjN2Y1OGVhNGUzMDk4OWQiO2k6NTtzOjk6Il9wcmV2aW91cyI7YToyOntzOjM6InVybCI7czo1OToiaHR0cDovLzEyNy4wLjAuMTo4MDAwL3N1cmF0LWtlbHVhci1iaWRhbmcvNDUvZG93bmxvYWQtZmluYWwiO3M6NToicm91dGUiO3M6MzQ6InN1cmF0LWtlbHVhci1iaWRhbmcuZG93bmxvYWQtZmluYWwiO319', 1783005772);

-- --------------------------------------------------------

--
-- Table structure for table `surat_keluar`
--

CREATE TABLE `surat_keluar` (
  `id` bigint UNSIGNED NOT NULL,
  `creator_id` bigint UNSIGNED NOT NULL,
  `bidang_id` bigint UNSIGNED DEFAULT NULL,
  `asal_surat_kode` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `asal_surat_nama` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `asal_surat_tipe` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `klasifikasi_surat_id` bigint UNSIGNED DEFAULT NULL,
  `no_urut` int DEFAULT NULL,
  `pic_user_id` bigint UNSIGNED DEFAULT NULL,
  `pimpinan_id` bigint UNSIGNED DEFAULT NULL,
  `catatan_koordinator` text COLLATE utf8mb4_unicode_ci,
  `tujuan_surat` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `perihal` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sifat_surat` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tanggal_surat` date DEFAULT NULL,
  `file_final` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `file_surat_upload` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `file_upload_original_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tte_code` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `no_surat_resmi` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `catatan_pimpinan` text COLLATE utf8mb4_unicode_ci,
  `approved_koordinator_at` timestamp NULL DEFAULT NULL,
  `approved_pimpinan_at` timestamp NULL DEFAULT NULL,
  `nomor_reserved_at` timestamp NULL DEFAULT NULL,
  `nomor_reserved_by` bigint UNSIGNED DEFAULT NULL,
  `dibatalkan_at` timestamp NULL DEFAULT NULL,
  `alasan_batal` text COLLATE utf8mb4_unicode_ci,
  `stamp_mode` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'manual',
  `stamp_positions` json DEFAULT NULL,
  `catatan_revisi` text COLLATE utf8mb4_unicode_ci,
  `status` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'draft',
  `metode_pembuatan` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'form',
  `tahun_nomor` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `surat_keluar`
--

INSERT INTO `surat_keluar` (`id`, `creator_id`, `bidang_id`, `asal_surat_kode`, `asal_surat_nama`, `asal_surat_tipe`, `klasifikasi_surat_id`, `no_urut`, `pic_user_id`, `pimpinan_id`, `catatan_koordinator`, `tujuan_surat`, `perihal`, `sifat_surat`, `tanggal_surat`, `file_final`, `file_surat_upload`, `file_upload_original_name`, `tte_code`, `no_surat_resmi`, `catatan_pimpinan`, `approved_koordinator_at`, `approved_pimpinan_at`, `nomor_reserved_at`, `nomor_reserved_by`, `dibatalkan_at`, `alasan_batal`, `stamp_mode`, `stamp_positions`, `catatan_revisi`, `status`, `metode_pembuatan`, `tahun_nomor`, `created_at`, `updated_at`) VALUES
(1, 8, 4, NULL, NULL, NULL, 6, 1, 3, 5, NULL, 'Kepala Dinas', 'Hasil PPDB', 'Biasa', '2026-06-10', 'surat_keluar/final/SURAT-1-1781098296.pdf', NULL, NULL, 'TTE-SIMSURAT-20260610-778777E8', '800.1.11.1/001/Pendas', NULL, '2026-06-10 06:28:16', '2026-06-10 06:31:32', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'diarsipkan', 'form', 2026, '2026-06-10 06:23:02', '2026-06-10 07:06:14'),
(2, 8, 4, NULL, NULL, NULL, 1, 1, 3, 5, NULL, 'Kepala Dinas', 'Hasil PPDB', 'Biasa', '2026-06-10', 'surat_keluar/final/SURAT-2-1781098552.pdf', NULL, NULL, 'TTE-SIMSURAT-20260610-ECE48EA0', '400.1/001/Pendas', NULL, '2026-06-10 06:34:49', '2026-06-10 06:35:52', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'diarsipkan', 'form', 2026, '2026-06-10 06:34:18', '2026-06-10 07:05:11'),
(4, 8, 4, NULL, NULL, NULL, 5, 3, 3, 5, NULL, 'Kepala Dinas', 'Pemenuhan Undangan Rapat', 'Biasa', '2026-06-10', 'surat_keluar/final/SURAT-4-1781107653.pdf', NULL, NULL, 'TTE-SIMSURAT-20260610-8E22FD09', '800/003/Pendas', NULL, '2026-06-10 09:06:45', '2026-06-10 09:07:33', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'diarsipkan', 'form', 2026, '2026-06-10 09:01:18', '2026-06-10 09:17:36'),
(5, 8, 4, NULL, NULL, NULL, 1, 4, 3, 5, NULL, 'Kepala Dinas Pendidikan', 'Hasil SPMB', 'Biasa', '2026-06-10', 'surat_keluar/final/SURAT-5-1781108363.pdf', NULL, NULL, 'TTE-SIMSURAT-20260610-99564C3A', '400.1/004/Pendas', NULL, '2026-06-10 09:19:00', '2026-06-10 09:19:22', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'diarsipkan', 'form', 2026, '2026-06-10 09:18:32', '2026-06-10 09:22:28'),
(6, 8, 4, NULL, NULL, NULL, 1, 1, 4, 6, NULL, 'Kepala Dinas Kesehatan', 'Vaksinasi Covid-19', 'Biasa', '2026-06-10', 'surat_keluar/final/SURAT-6-1781108790.pdf', NULL, NULL, 'TTE-SIMSURAT-20260610-9058B71C', '400.1/001/Disdikbud', NULL, '2026-06-10 09:26:11', '2026-06-10 09:26:30', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'diarsipkan', 'form', 2026, '2026-06-10 09:25:07', '2026-06-10 09:32:34'),
(7, 8, 4, NULL, NULL, NULL, 4, 6, 4, 6, NULL, '2025-07-08', 'perihal78', 'Biasa', '2025-08-07', 'surat_keluar/final/SURAT-7-1781109541.pdf', NULL, NULL, 'TTE-SIMSURAT-20260610-C5EED72E', '000.2.5/006/Pendas', NULL, '2026-06-10 09:34:52', '2026-06-10 09:39:01', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-10 09:33:37', '2026-06-10 09:39:02'),
(8, 8, 4, NULL, NULL, NULL, 4, 5, 4, 6, NULL, '2025-03-31', 'perihal26', 'Biasa', '2026-01-27', 'surat_keluar/final/SURAT-8-1781109312.pdf', NULL, NULL, 'TTE-SIMSURAT-20260610-BD6F3B8F', '000.2.5/005/Pendas', NULL, '2026-06-10 09:34:48', '2026-06-10 09:35:08', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-10 09:33:58', '2026-06-10 09:35:16'),
(9, 8, 4, NULL, NULL, NULL, 4, 9, 4, 6, NULL, '2024-06-17', 'perihal64', 'Biasa', '2024-11-17', 'surat_keluar/final/SURAT-9-1781110878.pdf', NULL, NULL, 'TTE-SIMSURAT-20260610-91F63E57', '000.2.5/009/Pendas', NULL, '2026-06-10 09:42:25', '2026-06-10 10:01:16', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-10 09:41:22', '2026-06-10 10:01:21'),
(10, 8, 4, NULL, NULL, NULL, 4, 8, 4, 6, NULL, '2025-07-20', 'perihal77', 'Biasa', '2026-02-20', 'surat_keluar/final/SURAT-10-1781110220.pdf', NULL, NULL, 'TTE-SIMSURAT-20260610-11DE1003', '000.2.5/008/Pendas', NULL, '2026-06-10 09:42:21', '2026-06-10 09:50:19', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-10 09:41:32', '2026-06-10 09:50:20'),
(11, 8, 4, NULL, NULL, NULL, 4, 7, 4, 6, NULL, '2024-10-01', 'perihal13', 'Biasa', '2025-11-25', 'surat_keluar/final/SURAT-11-1781109766.pdf', NULL, NULL, 'TTE-SIMSURAT-20260610-082C54F1', '000.2.5/007/Pendas', NULL, '2026-06-10 09:42:18', '2026-06-10 09:42:46', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-10 09:41:43', '2026-06-10 09:42:46'),
(12, 8, 4, NULL, NULL, NULL, 2, 2, 4, 6, NULL, 'Kepala Dinas', 'Ajakan Bukber', 'Biasa', '2026-06-10', 'surat_keluar/final/SURAT-12-1781109968.pdf', NULL, NULL, 'TTE-SIMSURAT-20260610-87B3C131', '400.10/002/Disdikbud', NULL, '2026-06-10 09:45:50', '2026-06-10 09:46:08', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-10 09:45:23', '2026-06-10 09:46:08'),
(13, 8, 4, NULL, NULL, NULL, 2, 3, 3, 5, NULL, 'Kepala Dinas', 'Pelatihan Guru', 'Biasa', '2026-06-15', 'surat_keluar/final/SURAT-13-1781487712.pdf', NULL, NULL, 'TTE-SIMSURAT-20260615-21214011', '400.10/003/Disdikbud', NULL, '2026-06-14 18:41:14', '2026-06-14 18:41:48', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-14 18:40:39', '2026-06-14 18:41:56'),
(14, 8, 4, NULL, NULL, NULL, 6, 11, 4, 6, NULL, 'Kepala Dinas', 'Lomba Siswa SD', 'Biasa', '2026-06-15', 'surat_keluar/final/SURAT-14-1781489008.pdf', NULL, NULL, 'TTE-SIMSURAT-20260615-477A7A22', '800.1.11.1/011/Pendas', NULL, '2026-06-14 18:50:03', '2026-06-14 19:03:27', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-14 18:46:50', '2026-06-14 19:03:28'),
(15, 8, 4, NULL, NULL, NULL, 6, 10, 4, 6, NULL, 'Kepala Dinas', 'Surat Perintah', 'Biasa', '2026-06-15', 'surat_keluar/final/SURAT-15-1781488394.pdf', NULL, NULL, 'TTE-SIMSURAT-20260615-AF5F13EA', '800.1.11.1/010/Pendas', NULL, '2026-06-14 18:49:59', '2026-06-14 18:53:14', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-14 18:47:27', '2026-06-14 18:53:14'),
(16, 8, 4, NULL, NULL, NULL, 6, 4, 4, 6, NULL, 'Kepala Dinas', 'Lomba Siswa SMP', 'Biasa', '2026-06-15', 'surat_keluar/final/SURAT-16-1781488334.pdf', NULL, NULL, 'TTE-SIMSURAT-20260615-E91CA898', '800.1.11.1/004/Disdikbud', NULL, '2026-06-14 18:49:55', '2026-06-14 18:52:14', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-14 18:48:17', '2026-06-14 18:52:15'),
(17, 8, 4, NULL, NULL, NULL, 3, 19, 4, 6, NULL, 'Kepala Dinas', 'Lomba Siswa SD', 'Biasa', '2026-06-15', 'surat_keluar/final/SURAT-17-1781615977.pdf', NULL, NULL, 'TTE-SIMSURAT-20260616-D5812B1D', '000.6.3/019/Disdikbud', NULL, '2026-06-14 19:21:01', '2026-06-16 06:19:36', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-14 19:19:26', '2026-06-16 06:19:37'),
(18, 8, 4, NULL, NULL, NULL, 3, 6, 4, 6, NULL, 'Kepala Dinas', 'Lomba Siswa SMP', 'Biasa', '2026-06-15', 'surat_keluar/final/SURAT-18-1781491082.pdf', NULL, NULL, 'TTE-SIMSURAT-20260615-6DFD5F8C', '000.6.3/006/Disdikbud', NULL, '2026-06-14 19:20:57', '2026-06-14 19:38:02', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-14 19:19:51', '2026-06-14 19:38:03'),
(19, 8, 4, NULL, NULL, NULL, 4, 5, 4, 6, NULL, 'Kepala Dinas', 'Rapat Pimpinan', 'Biasa', '2026-06-15', 'surat_keluar/final/SURAT-19-1781490083.pdf', NULL, NULL, 'TTE-SIMSURAT-20260615-622872EA', '000.2.5/005/Disdikbud', NULL, '2026-06-14 19:20:54', '2026-06-14 19:21:22', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-14 19:20:21', '2026-06-14 19:21:23'),
(20, 8, 4, NULL, NULL, NULL, 1, 18, 4, 6, NULL, 'Kepala Dinas', 'Hasil PPDB', 'Biasa', '2026-06-16', 'surat_keluar/final/SURAT-20-1781615908.pdf', NULL, NULL, 'TTE-SIMSURAT-20260616-155DFA7F', '400.1/018/Disdikbud', NULL, '2026-06-16 06:18:05', '2026-06-16 06:18:26', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-16 06:17:42', '2026-06-16 06:18:29'),
(21, 8, 4, NULL, NULL, NULL, 1, 20, 4, 6, NULL, 'Kepala Dinas', 'Hasil PPDB', 'Biasa', '2026-06-16', 'surat_keluar/final/SURAT-21-1781616223.pdf', NULL, NULL, 'TTE-SIMSURAT-20260616-9B22CAB6', '400.1/020/Disdikbud', NULL, '2026-06-16 06:23:19', '2026-06-16 06:23:42', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-16 06:22:55', '2026-06-16 06:23:43'),
(22, 8, 4, NULL, NULL, NULL, 1, 21, 4, 6, NULL, 'Kepala Dinas', 'Hasil SPMB', 'Biasa', '2026-06-16', 'surat_keluar/final/SURAT-22-1781616426.pdf', NULL, NULL, 'TTE-SIMSURAT-20260616-1C4743F3', '400.1/021/Disdikbud', NULL, '2026-06-16 06:26:48', '2026-06-16 06:27:06', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-16 06:26:10', '2026-06-16 06:27:06'),
(23, 8, 4, NULL, NULL, NULL, 1, 22, 4, 5, NULL, 'Kepala Dinas', 'Hasil SPMB 2', 'Biasa', '2026-06-16', 'surat_keluar/final/SURAT-23-1781616866.pdf', NULL, NULL, 'TTE-SIMSURAT-20260616-F00D0096', '400.1/022/Disdikbud', NULL, '2026-06-16 06:34:02', '2026-06-16 06:34:26', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-16 06:33:34', '2026-06-16 06:34:27'),
(24, 8, 4, NULL, NULL, NULL, 1, 23, 4, 6, NULL, 'Kepala Dinas', 'Hasil SPMB 3', 'Biasa', '2026-06-16', 'surat_keluar/final/SURAT-24-1781617498.pdf', NULL, NULL, 'TTE-SIMSURAT-20260616-7C04A89E', '400.1/023/Disdikbud', NULL, '2026-06-16 06:44:39', '2026-06-16 06:44:58', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-16 06:42:56', '2026-06-16 06:44:59'),
(25, 8, 4, NULL, NULL, NULL, 6, 24, 4, 6, NULL, 'Kepala Dinas', 'Hasil SPMB 4', 'Biasa', '2026-06-16', 'surat_keluar/final/SURAT-25-1781618003.pdf', NULL, NULL, 'TTE-SIMSURAT-20260616-AF815BAC', '800.1.11.1/024/Disdikbud', NULL, '2026-06-16 06:44:36', '2026-06-16 06:53:22', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-16 06:43:40', '2026-06-16 06:53:23'),
(26, 8, 4, NULL, NULL, NULL, 6, NULL, NULL, NULL, NULL, 'Kepala Dinas', 'Pelatihan Teacher as Conselor', 'Biasa', '2026-06-19', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'diajukan', 'form', 2026, '2026-06-18 18:21:20', '2026-06-18 18:21:34'),
(27, 8, 4, NULL, NULL, NULL, 6, 25, 3, 5, NULL, 'Kepala DInas', 'Koordinasi Pelatihan Guru', 'Biasa', '2026-06-19', 'surat_keluar/final/SURAT-27-1781835188.pdf', NULL, NULL, 'TTE-SIMSURAT-20260619-81733924', '800.1.11.1/025/Disdikbud', NULL, '2026-06-18 19:12:33', '2026-06-18 19:13:06', NULL, NULL, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'form', 2026, '2026-06-18 19:11:56', '2026-06-18 19:13:10'),
(28, 8, 4, NULL, NULL, NULL, 6, 26, NULL, NULL, NULL, 'Dinas Kesehatan', 'Penyetujuan Vaksinasi Covid-19 Tingkat Sekolah Dasar', 'Biasa', '2026-06-25', NULL, 'surat_keluar/upload/YgrdaHSYD3GjWCbo32E9yZJPT8e1lPvM6CvmrxZc.pdf', 'CV Ari Aprianto.pdf', NULL, '800.1.11.1/026/Pendas', NULL, NULL, NULL, '2026-06-25 08:39:00', 8, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'upload', 2026, '2026-06-25 08:39:00', '2026-06-25 08:42:03'),
(29, 8, 4, NULL, NULL, NULL, 2, 4, NULL, NULL, NULL, 'Dinas Kesehatan', 'Penyetujuan Vaksinasi Covid-19 Tingkat SD', 'Biasa', '2026-06-25', NULL, 'surat_keluar/upload/TRREw1XKZlkF8hckvQyamWNPW4t7efzF3P7Jrlkl.pdf', 'CV Ari Aprianto.pdf', NULL, '400.10/004/Pendas', NULL, NULL, NULL, '2026-06-25 08:39:48', 8, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'upload', 2026, '2026-06-25 08:39:48', '2026-06-25 08:40:34'),
(30, 8, 4, NULL, NULL, NULL, 6, 27, NULL, NULL, NULL, 'Dinas Kesehatan', 'Vaksinasi Covid-19', 'Biasa', '2026-06-25', NULL, 'surat_keluar/upload/sXjkvKSStP38OP5CaPPoWi2wnIPdK9oY2zn6y0kd.pdf', 'CV Ari Aprianto.pdf', NULL, '800.1.11.1/027/Pendas', NULL, NULL, NULL, '2026-06-25 08:45:22', 8, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'upload', 2026, '2026-06-25 08:45:22', '2026-06-25 08:45:37'),
(31, 8, 4, NULL, NULL, NULL, 2, 5, NULL, NULL, NULL, 'Disdukcapil', 'Pendataan Siswa', 'Biasa', '2026-06-25', NULL, NULL, NULL, NULL, '400.10/005/Pendas', NULL, NULL, NULL, '2026-06-25 08:46:25', 8, '2026-06-25 09:34:12', NULL, 'manual', NULL, NULL, 'batal', 'upload', 2026, '2026-06-25 08:46:25', '2026-06-25 09:34:12'),
(32, 8, 4, NULL, NULL, NULL, 6, 28, 3, 6, NULL, 'BKPSDM', 'Administrasi Kepegawaian', 'Biasa', '2026-06-25', 'surat_keluar/final/upload_32_1782404618.pdf', 'surat_keluar/upload/QziboWfIb0ZsDY2uiKZFufe0wrcIV5DR8XJOvsd5.pdf', 'CV Ari Aprianto.pdf', 'TTE-SIMSURAT-20260625-DA55C3FE', '800.1.11.1/028/Pendas', NULL, '2026-06-25 08:51:42', '2026-06-25 09:23:38', '2026-06-25 08:51:01', 8, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'upload', 2026, '2026-06-25 08:51:01', '2026-06-25 09:23:38'),
(33, 8, 4, NULL, NULL, NULL, 6, 29, 3, 5, NULL, 'BKPSDM', 'Administrasi Kepagawaian Lanjutan', 'Biasa', '2026-06-25', 'surat_keluar/final/upload_33_1782405347.pdf', 'surat_keluar/upload/kV1PTgJJq8zMgJnuaopngQilmpcgcsNfQxh2HFkX.pdf', 'Mail Surat P1.pdf', 'TTE-SIMSURAT-20260625-A0089530', '800.1.11.1/029/Pendas', NULL, '2026-06-25 09:35:27', '2026-06-25 09:35:47', '2026-06-25 09:34:38', 8, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'upload', 2026, '2026-06-25 09:34:38', '2026-06-25 09:35:47'),
(34, 8, 4, NULL, NULL, NULL, 6, 30, 3, 5, NULL, 'BKPSDM', 'Pemindahan Tugas', 'Biasa', '2026-06-25', 'surat_keluar/final/upload_34_1782406117.pdf', 'surat_keluar/upload/rYti2540w1y1DIZ7nozzgZ6spekl1FzURPvKGZxF.pdf', 'Template-Surat-Keputusan-Mekari-Sign.docx.pdf', 'TTE-SIMSURAT-20260625-B71B3FDD', '800.1.11.1/030/Pendas', NULL, '2026-06-25 09:48:16', '2026-06-25 09:48:37', '2026-06-25 09:47:36', 8, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'upload', 2026, '2026-06-25 09:47:36', '2026-06-25 09:48:37'),
(35, 8, 4, NULL, NULL, NULL, 6, 31, 3, 5, NULL, 'Dinas Kesehatan', 'Vaksinasi Covid-19', 'Biasa', '2026-06-26', 'surat_keluar/final/upload_35_1782454697.pdf', 'surat_keluar/upload/PD9k6JwvNykTkgT2o7QPJY4lYbMU7Pg0XbfrT58h.pdf', 'ATS Indonesia.pdf', 'TTE-SIMSURAT-20260626-7D5DBC1D', '800.1.11.1/031/Pendas', NULL, '2026-06-25 23:17:24', '2026-06-25 23:18:17', '2026-06-25 23:16:18', 8, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'upload', 2026, '2026-06-25 23:16:18', '2026-06-25 23:18:17'),
(36, 8, 4, 'Disdikbud', 'Dinas Pendidikan dan Kebudayaan', 'dinas', 6, 1, 4, 6, NULL, 'Kepala Dinas', 'Penerima SPMB TA. 2026', 'Biasa', '2026-07-01', 'surat_keluar/final/upload_36_1782875333.pdf', 'surat_keluar/upload/3VUnubVIW1fA6EFvgWR0oesCxJJ9FmdJLRT3Jl4z.pdf', 'Mail Surat P1.pdf', 'TTE-SIMSURAT-20260701-48819E98', '800.1.11.1/001/Disdikbud', NULL, '2026-06-30 20:08:26', '2026-06-30 20:08:53', '2026-06-30 20:07:20', 8, NULL, NULL, 'manual', NULL, NULL, 'resmi', 'upload', 2026, '2026-06-30 20:07:20', '2026-06-30 20:08:53'),
(37, 8, 4, 'Disdikbud', 'Dinas Pendidikan dan Kebudayaan', 'dinas', 6, 2, 4, 6, NULL, 'Kepala Dinas', 'Administrasi Kepegawaian v3', 'Biasa', '2026-07-01', 'surat_keluar/final/upload_37_1782878372.pdf', 'surat_keluar/upload/9rCoEkSA9rcCj9852nmy4EcuUoTM2AJrnLh7OVP6.pdf', 'Mail Surat P1.pdf', 'TTE-SIMSURAT-20260701-C90E5E58', '800.1.11.1/002/Disdikbud', NULL, '2026-06-30 20:31:34', '2026-06-30 20:59:32', '2026-06-30 20:27:29', 8, NULL, NULL, 'manual', '{\"qr\": {\"page\": 1, \"x_percent\": 20.8, \"y_percent\": 55.6, \"width_percent\": 12, \"height_percent\": 12}, \"tte\": {\"page\": 1, \"x_percent\": 47, \"y_percent\": 48, \"width_percent\": 35, \"height_percent\": 12}, \"nomor\": {\"page\": 1, \"x_percent\": 19.8, \"y_percent\": 7.8, \"width_percent\": 30, \"height_percent\": 4}}', NULL, 'resmi', 'upload', 2026, '2026-06-30 20:27:29', '2026-06-30 20:59:32'),
(38, 8, 4, 'Disdikbud', 'Dinas Pendidikan dan Kebudayaan', 'dinas', 2, 1, 4, 6, NULL, 'Kepala dinas', 'Kegiatan lomba antar SMP', 'Biasa', '2026-07-01', 'surat_keluar/final/upload_38_1782878342.pdf', 'surat_keluar/upload/4esIX4yKXFHXwq792hbMu5ouAiryDzd3yDVUv38q.pdf', 'Mail Surat P1.pdf', 'TTE-SIMSURAT-20260701-F30E6DF5', '400.10/001/Disdikbud', NULL, '2026-06-30 20:53:57', '2026-06-30 20:59:02', '2026-06-30 20:52:38', 8, NULL, NULL, 'manual', '{\"qr\": {\"page\": 1, \"x_percent\": 17.8, \"y_percent\": 53.7, \"width_percent\": 12, \"height_percent\": 12}, \"tte\": {\"page\": 1, \"x_percent\": 43.8, \"y_percent\": 48.1, \"width_percent\": 35, \"height_percent\": 12}, \"nomor\": {\"page\": 1, \"x_percent\": 20.6, \"y_percent\": 8.3, \"width_percent\": 30, \"height_percent\": 4}}', NULL, 'resmi', 'upload', 2026, '2026-06-30 20:52:38', '2026-06-30 20:59:02'),
(39, 8, 4, 'Disdikbud', 'Dinas Pendidikan dan Kebudayaan', 'dinas', 6, 3, 4, 6, NULL, 'Kepala Dinas', 'Kepegawaian', 'Biasa', '2026-07-01', 'surat_keluar/final/upload_39_1782878582.pdf', 'surat_keluar/upload/6fE5EIIEiS8jchKZ8hnOGYWR1WzNZoIFh8qayHp7.pdf', 'Mail Surat P1.pdf', 'TTE-SIMSURAT-20260701-FE0371BD', '800.1.11.1/003/Disdikbud', NULL, '2026-06-30 21:02:43', '2026-06-30 21:03:02', '2026-06-30 21:00:41', 8, NULL, NULL, 'manual', '{\"qr\": {\"page\": 1, \"x_percent\": 18.4, \"y_percent\": 53.6, \"width_percent\": 15, \"height_percent\": 12}, \"tte\": {\"page\": 1, \"x_percent\": 62.2, \"y_percent\": 49.8, \"width_percent\": 15, \"height_percent\": 12}, \"nomor\": {\"page\": 1, \"x_percent\": 20.4, \"y_percent\": 8.8, \"width_percent\": 20, \"height_percent\": 4}}', NULL, 'resmi', 'upload', 2026, '2026-06-30 21:00:41', '2026-06-30 21:03:02'),
(40, 8, 4, 'Disdikbud', 'Dinas Pendidikan dan Kebudayaan', 'dinas', 6, 4, 4, 6, NULL, 'Kepala Dinas', 'Pegawai Mutasi', 'Biasa', '2026-07-01', 'surat_keluar/final/upload_40_1782878990.pdf', 'surat_keluar/upload/c7gYqWOMrAR3unAtuL9GgA37A6KePvXvUTFw75ot.pdf', 'Mail Surat P1.pdf', 'TTE-SIMSURAT-20260701-CCB1DB93', '800.1.11.1/004/Disdikbud', NULL, '2026-06-30 21:09:34', '2026-06-30 21:09:50', '2026-06-30 21:08:44', 8, NULL, NULL, 'manual', '{\"qr\": {\"page\": 1, \"x_percent\": 10, \"y_percent\": 75, \"width_percent\": 12, \"height_percent\": 12}, \"tte\": {\"page\": 1, \"x_percent\": 55, \"y_percent\": 75, \"width_percent\": 35, \"height_percent\": 12}, \"nomor\": {\"page\": 1, \"x_percent\": 10.2, \"y_percent\": 12.4, \"width_percent\": 30, \"height_percent\": 4}}', NULL, 'resmi', 'upload', 2026, '2026-06-30 21:08:44', '2026-06-30 21:09:50'),
(41, 8, 4, 'Disdikbud', 'Dinas Pendidikan dan Kebudayaan', 'dinas', 6, 5, 4, 6, NULL, 'Kepala Dinas', 'Penyelesaian Administrasi Pegawai', 'Biasa', '2026-07-02', 'surat_keluar/final/upload_41_1782998144.pdf', 'surat_keluar/upload/5e4DHvW1V47loLKaEM2lz0u9lwR9hFan5snN9Rac.pdf', 'Mail Surat P1.pdf', 'TTE-SIMSURAT-20260702-BE022F3B', '800.1.11.1/005/Disdikbud', NULL, '2026-07-02 06:08:01', '2026-07-02 06:15:44', '2026-07-02 06:05:37', 8, NULL, NULL, 'manual', '{\"tte\": {\"page\": 1, \"x_percent\": 55, \"y_percent\": 74.5, \"width_percent\": 35, \"height_percent\": 12}}', NULL, 'resmi', 'upload', 2026, '2026-07-02 06:05:37', '2026-07-02 06:15:44'),
(42, 8, 4, 'Disdikbud', 'Dinas Pendidikan dan Kebudayaan', 'dinas', 2, 2, 4, 6, NULL, 'Kepala Dinas', 'Lomba Cerdas Cermat Tingkat SD', 'Biasa', '2026-07-02', 'surat_keluar/final/upload_42_1782997700.pdf', 'surat_keluar/upload/C15OLSwPMgDyCdajjVlkUpX4BBmKKHDyh4BQPcLE.pdf', 'Mail Surat P1.pdf', 'TTE-SIMSURAT-20260702-B7AD0D19', '400.10/002/Disdikbud', NULL, '2026-07-02 06:07:58', '2026-07-02 06:08:20', '2026-07-02 06:07:10', 8, NULL, NULL, 'manual', '{\"tte\": {\"page\": 1, \"x_percent\": 11.8, \"y_percent\": 75, \"width_percent\": 35, \"height_percent\": 12}}', NULL, 'resmi', 'upload', 2026, '2026-07-02 06:07:10', '2026-07-02 06:08:20'),
(43, 8, 4, 'Disdikbud', 'Dinas Pendidikan dan Kebudayaan', 'dinas', 6, 6, 4, 5, NULL, 'Kepala DInas', 'Mutasi Pegawai', 'Biasa', '2026-07-02', 'surat_keluar/final/upload_43_1782998658.pdf', 'surat_keluar/upload/zNynaOrddzMigV5iaM9EfpADnzj4A20wk37NAJGe.pdf', 'Mail Surat P1.pdf', 'TTE-SIMSURAT-20260702-19682F53', '800.1.11.1/006/Disdikbud', NULL, '2026-07-02 06:23:59', '2026-07-02 06:24:18', '2026-07-02 06:22:52', 8, NULL, NULL, 'manual', '{\"tte\": {\"page\": 1, \"x_percent\": 53.7, \"y_percent\": 75, \"width_percent\": 35, \"height_percent\": 12}}', NULL, 'resmi', 'upload', 2026, '2026-07-02 06:22:52', '2026-07-02 06:24:18'),
(44, 8, 4, 'Disdikbud', 'Dinas Pendidikan dan Kebudayaan', 'dinas', 6, 7, 4, 5, NULL, 'Kepala Dinas', 'Registrasi Pegawai Baru', 'Biasa', '2026-07-02', 'surat_keluar/final/upload_44_1783005457.pdf', 'surat_keluar/upload/5nd42X4TvhycfZnn0OzbP4MmCs1kjKRqBXpqBETM.pdf', 'Mail Surat P1.pdf', 'TTE-SIMSURAT-20260702-77747829', '800.1.11.1/007/Disdikbud', NULL, '2026-07-02 08:10:51', '2026-07-02 08:17:37', '2026-07-02 07:41:37', 8, NULL, NULL, 'manual', '{\"tte\": {\"page\": 1, \"x_percent\": 55, \"y_percent\": 75, \"width_percent\": 35, \"height_percent\": 12}}', NULL, 'resmi', 'upload', 2026, '2026-07-02 07:41:37', '2026-07-02 08:17:37'),
(45, 8, 4, 'Disdikbud', 'Dinas Pendidikan dan Kebudayaan', 'dinas', 6, 8, 4, 5, NULL, 'Kepala Dinas', 'Registrasi Pegawai Baru', 'Biasa', '2026-07-02', 'surat_keluar/final/upload_45_1783005667.pdf', 'surat_keluar/upload/4SUwwb1egPfxC2Cw80UgY0mBxmY4NSY5IxTkkm6d.pdf', 'Mail Surat P1.pdf', 'TTE-SIMSURAT-20260702-035FFB2B', '800.1.11.1/008/Disdikbud', NULL, '2026-07-02 08:19:28', '2026-07-02 08:21:07', '2026-07-02 08:18:37', 8, NULL, NULL, 'manual', '{\"tte\": {\"page\": 1, \"x_percent\": 51.6, \"y_percent\": 75, \"width_percent\": 35, \"height_percent\": 12}}', NULL, 'resmi', 'upload', 2026, '2026-07-02 08:18:37', '2026-07-02 08:21:07');

-- --------------------------------------------------------

--
-- Table structure for table `surat_masuk`
--

CREATE TABLE `surat_masuk` (
  `id` bigint UNSIGNED NOT NULL,
  `pic_user_id` bigint UNSIGNED DEFAULT NULL,
  `current_handler_id` bigint UNSIGNED DEFAULT NULL,
  `nama_pengirim` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `asal_pengirim` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tgl_pengirim` date NOT NULL,
  `no_surat` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `perihal` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `file_surat` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('baru','didisposisi','diproses','ditindaklanjuti','selesai','diarsipkan') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'baru',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `surat_masuk`
--

INSERT INTO `surat_masuk` (`id`, `pic_user_id`, `current_handler_id`, `nama_pengirim`, `asal_pengirim`, `tgl_pengirim`, `no_surat`, `perihal`, `file_surat`, `status`, `created_at`, `updated_at`) VALUES
(1, 4, 4, 'Dimas', 'Cibuaya', '2026-06-10', '400.1.1/003/CB', 'Undangan Rapat', 'surat_masuk/32sqSJNBYZjqbVX62Bo7sKXElt9JhhfEinPDF3OM.pdf', 'diarsipkan', '2026-06-10 08:54:51', '2026-06-10 09:06:03'),
(2, 9, 9, 'Asep', 'BKPSDM Karawang', '2026-06-18', '800.1.11.1/897/BKPSDM', 'Pelatihan Guru', 'surat_masuk/CV6mO90OPVXLaiNNxhuOnaF0m2097Z8iVrIcoKfU.pdf', 'diarsipkan', '2026-06-18 09:06:19', '2026-06-18 09:09:37'),
(3, 9, 9, 'Asep', 'BKPSDM', '2026-06-19', '800.1.11.1/900/BKPSDM', 'Pelatihan guru', 'surat_masuk/RQq9WPZzd02OINF1gAC0mLTwcf4RT0fAFtMnY4Ki.pdf', 'diarsipkan', '2026-06-18 19:04:04', '2026-06-18 19:07:51'),
(4, 4, 4, 'Asep Jaenudin', 'Dinas Kesehatan', '2026-06-25', '500.1.1/400/Dinkes', 'Penyuluhan Vaksin Covid-19', 'surat_masuk/Orr6WMTRaSoOhUMCPxS9UuAhcaRkWbTBIqAoU8DJ.pdf', 'diarsipkan', '2026-06-25 00:15:26', '2026-06-25 00:19:24');

-- --------------------------------------------------------

--
-- Table structure for table `tindak_lanjut`
--

CREATE TABLE `tindak_lanjut` (
  `id` bigint UNSIGNED NOT NULL,
  `surat_masuk_id` bigint UNSIGNED NOT NULL,
  `executor_id` bigint UNSIGNED NOT NULL,
  `laporan_hasil` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `file_lampiran` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tgl_selesai` datetime DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `status` enum('diproses','selesai') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'diproses'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `tindak_lanjut`
--

INSERT INTO `tindak_lanjut` (`id`, `surat_masuk_id`, `executor_id`, `laporan_hasil`, `file_lampiran`, `tgl_selesai`, `created_at`, `updated_at`, `status`) VALUES
(1, 1, 4, 'Surat telah disampaikan\r\nTelah dibuat surat keluar', NULL, '2026-06-10 15:59:03', '2026-06-10 08:59:03', '2026-06-10 08:59:03', 'diproses'),
(2, 2, 9, 'Sudah koordinasi dengan pihak terkait', NULL, '2026-06-18 16:09:15', '2026-06-18 09:09:15', '2026-06-18 09:09:15', 'diproses'),
(3, 3, 9, 'Telah Ditindaklanjuti', 'tindak_lanjut/2cMgkFXGeE9204Q3qLKuwVTqPVluGu1eifrMkW6o.jpg', '2026-06-19 02:07:15', '2026-06-18 19:07:15', '2026-06-18 19:07:15', 'diproses'),
(4, 4, 4, 'Telah koordinasi dengan pihak terkait', NULL, '2026-06-25 07:18:47', '2026-06-25 00:18:47', '2026-06-25 00:18:47', 'diproses');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint UNSIGNED NOT NULL,
  `nip` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `bidang_id` bigint UNSIGNED NOT NULL,
  `jabatan` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `jabatan_asn` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `role` enum('Admin','Staff','Pimpinan','Koordinator Bidang','Super Admin') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `profile_photo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `nip`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`, `bidang_id`, `jabatan`, `jabatan_asn`, `role`, `profile_photo`) VALUES
(1, '2020123124', 'Dalip', 'admin@example.com', NULL, '$2y$12$nPRz6LwahVMzSZo/1rvsve5KCvcAMeH6deoQTBQVDtPrBBlFCoRG2', NULL, '2026-05-24 06:18:03', '2026-06-16 19:32:39', 1, 'Administrator Sistem', 'Pranata Komputer', 'Super Admin', 'EnLhwGHqmRUbZgvJrv1ftGgM4r2ET1hzEJ55EwfH.jpg'),
(3, '089789090213', 'Wahid', 'wahid@gmail.com', NULL, '$2y$12$s5AkRsneC7SZW7CXUSzOe.cp3GGjxxqx/K/2ACRqZfM5z4IA85iKK', NULL, '2026-05-25 04:44:03', '2026-05-25 05:32:28', 4, 'Kepala Bidang', NULL, 'Koordinator Bidang', NULL),
(4, '45634356345', 'Rusdianto', 'rusdi@gmail.com', NULL, '$2y$12$WubAyVMwG36aUDHvkc92vuQLXsF61UYm8YCwhFQwqKMqZETfhdfU6', NULL, '2026-05-25 05:32:06', '2026-05-30 05:57:24', 4, 'Kepala Seksi Kesiswaan & Kelembagaan', NULL, 'Koordinator Bidang', NULL),
(5, '0912893824', 'Fuad', 'fuad@gmail.com', NULL, '$2y$12$DumuEkogsmPFXZ6x5YjSee8w0JamTECzWMnzKwtCzFDEIR7x4e6WC', NULL, '2026-05-28 04:59:33', '2026-07-02 06:32:47', 1, 'Kepala Dinas', NULL, 'Pimpinan', 'rKYJnFNDkKMb77240LbYCYpTWov5XTqL9PICMfbl.jpg'),
(6, '762846237', 'Feri', 'feri@example.com', NULL, '$2y$12$gW/FQ2EWA.FZhBPLlDyQLu2SaaqotNbAEn2y22ZvaNJ6mMJs2sBjy', NULL, '2026-05-28 05:00:20', '2026-05-29 06:45:37', 1, 'Sekretaris', NULL, 'Pimpinan', NULL),
(7, '6723846823', 'Bujang', 'bjg@example.com', NULL, '$2y$12$Ld7oPOIoiklrLozjtt/MoO0RkftQSf62jI6T1nGg5ApOQxPkBSJsS', NULL, '2026-05-28 05:03:26', '2026-06-18 09:04:46', 1, 'Staff Umum Kepegawaian', 'Eselon iv', 'Admin', 'OX59wvQZKZJaVXs7gpz8M9CSnCqIEeowhThUTWd5.jpg'),
(8, '0982323212', 'Nasir', 'nasir@gmail.com', NULL, '$2y$12$v1TK0b6QKdPePahWvB6iVeI7QrKmcsZeTHbWWG9zTFG/zAaX/EGCm', NULL, '2026-05-30 06:06:46', '2026-06-16 04:54:17', 4, 'Staff Pendas', 'Pranata Komputer', 'Staff', 'eoXcs3eOTRu3nHpdjDq5DZfucLvcdtjkAd4nXKyR.jpg'),
(9, '468239734', 'Ujang Saepudin', 'ujg@gmail.com', NULL, '$2y$12$ityDnKxIeMe4xGGNDlg8NeCEpDg3MFnLw/4qlTQdNtWvEd4ISVnee', NULL, '2026-06-02 22:06:14', '2026-06-02 22:06:14', 4, 'Kepala Seksi GTK & Kurikulum', NULL, 'Koordinator Bidang', NULL),
(10, '67293927423', 'Isal', 'isal@gmail.com', NULL, '$2y$12$lEefppAiwJzkHrxgqxP7vOSqPocSxDDN9uzkjehkC/gd4l5jSP1Q.', NULL, '2026-06-03 00:24:21', '2026-06-16 05:56:20', 7, 'Kepala Bidang', NULL, 'Koordinator Bidang', NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `bidang`
--
ALTER TABLE `bidang`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `disposisi`
--
ALTER TABLE `disposisi`
  ADD PRIMARY KEY (`id`),
  ADD KEY `disposisi_surat_masuk_id_foreign` (`surat_masuk_id`),
  ADD KEY `disposisi_from_user_id_foreign` (`from_user_id`),
  ADD KEY `disposisi_to_user_id_foreign` (`to_user_id`),
  ADD KEY `disposisi_bidang_id_foreign` (`bidang_id`),
  ADD KEY `disposisi_pic_user_id_foreign` (`pic_user_id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `klasifikasi_surat`
--
ALTER TABLE `klasifikasi_surat`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `klasifikasi_surat_kode_unique` (`kode`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `surat_keluar`
--
ALTER TABLE `surat_keluar`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `surat_keluar_nomor_asal_unique` (`tahun_nomor`,`klasifikasi_surat_id`,`asal_surat_kode`,`no_urut`),
  ADD KEY `surat_keluar_creator_id_foreign` (`creator_id`),
  ADD KEY `surat_keluar_pic_user_id_foreign` (`pic_user_id`),
  ADD KEY `surat_keluar_pimpinan_id_foreign` (`pimpinan_id`),
  ADD KEY `bidang_id_foreign` (`bidang_id`),
  ADD KEY `surat_keluar_klasifikasi_surat_id_foreign` (`klasifikasi_surat_id`),
  ADD KEY `surat_keluar_nomor_reserved_by_foreign` (`nomor_reserved_by`);

--
-- Indexes for table `surat_masuk`
--
ALTER TABLE `surat_masuk`
  ADD PRIMARY KEY (`id`),
  ADD KEY `surat_masuk_current_handler_id_foreign` (`current_handler_id`),
  ADD KEY `surat_masuk_pic_user_id_foreign` (`pic_user_id`);

--
-- Indexes for table `tindak_lanjut`
--
ALTER TABLE `tindak_lanjut`
  ADD PRIMARY KEY (`id`),
  ADD KEY `tindak_lanjut_surat_masuk_id_foreign` (`surat_masuk_id`),
  ADD KEY `tindak_lanjut_executor_id_foreign` (`executor_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`),
  ADD UNIQUE KEY `users_nip_unique` (`nip`),
  ADD KEY `users_bidang_id_foreign` (`bidang_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `bidang`
--
ALTER TABLE `bidang`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `disposisi`
--
ALTER TABLE `disposisi`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `klasifikasi_surat`
--
ALTER TABLE `klasifikasi_surat`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT for table `surat_keluar`
--
ALTER TABLE `surat_keluar`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=46;

--
-- AUTO_INCREMENT for table `surat_masuk`
--
ALTER TABLE `surat_masuk`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `tindak_lanjut`
--
ALTER TABLE `tindak_lanjut`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `disposisi`
--
ALTER TABLE `disposisi`
  ADD CONSTRAINT `disposisi_bidang_id_foreign` FOREIGN KEY (`bidang_id`) REFERENCES `bidang` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `disposisi_from_user_id_foreign` FOREIGN KEY (`from_user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `disposisi_pic_user_id_foreign` FOREIGN KEY (`pic_user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `disposisi_surat_masuk_id_foreign` FOREIGN KEY (`surat_masuk_id`) REFERENCES `surat_masuk` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `disposisi_to_user_id_foreign` FOREIGN KEY (`to_user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `surat_keluar`
--
ALTER TABLE `surat_keluar`
  ADD CONSTRAINT `bidang_id_foreign` FOREIGN KEY (`bidang_id`) REFERENCES `bidang` (`id`) ON DELETE SET NULL ON UPDATE RESTRICT,
  ADD CONSTRAINT `surat_keluar_creator_id_foreign` FOREIGN KEY (`creator_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `surat_keluar_klasifikasi_surat_id_foreign` FOREIGN KEY (`klasifikasi_surat_id`) REFERENCES `klasifikasi_surat` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `surat_keluar_nomor_reserved_by_foreign` FOREIGN KEY (`nomor_reserved_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `surat_keluar_pic_user_id_foreign` FOREIGN KEY (`pic_user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `surat_keluar_pimpinan_id_foreign` FOREIGN KEY (`pimpinan_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `surat_masuk`
--
ALTER TABLE `surat_masuk`
  ADD CONSTRAINT `surat_masuk_current_handler_id_foreign` FOREIGN KEY (`current_handler_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `surat_masuk_pic_user_id_foreign` FOREIGN KEY (`pic_user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `tindak_lanjut`
--
ALTER TABLE `tindak_lanjut`
  ADD CONSTRAINT `tindak_lanjut_executor_id_foreign` FOREIGN KEY (`executor_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `tindak_lanjut_surat_masuk_id_foreign` FOREIGN KEY (`surat_masuk_id`) REFERENCES `surat_masuk` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_bidang_id_foreign` FOREIGN KEY (`bidang_id`) REFERENCES `bidang` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
