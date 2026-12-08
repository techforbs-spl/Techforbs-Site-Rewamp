-- TechForbs MySQL Schema (Hostinger / Production MySQL 8+ or MariaDB 10.5+)
-- Auto-created at runtime on first request, or import directly via phpMyAdmin.

CREATE TABLE IF NOT EXISTS portfolio_projects (
  id VARCHAR(96) NOT NULL PRIMARY KEY,
  sort_order INT NOT NULL DEFAULT 0,
  brand VARCHAR(120) NOT NULL,
  title VARCHAR(180) NOT NULL,
  description TEXT NOT NULL,
  image VARCHAR(512) NOT NULL,
  image_public_id VARCHAR(255) NULL,
  bg_color VARCHAR(16) NOT NULL DEFAULT '#13141f',
  logo_src VARCHAR(512) NOT NULL,
  logo_public_id VARCHAR(255) NULL,
  logo_alt VARCHAR(140) NOT NULL,
  logo_mode VARCHAR(32) NOT NULL DEFAULT 'white-filter',
  category VARCHAR(32) NOT NULL DEFAULT 'ecommerce',
  industry VARCHAR(120) NOT NULL,
  deliverable VARCHAR(140) NOT NULL,
  tags_json TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_portfolio_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS portfolio_case_studies (
  id VARCHAR(96) NOT NULL PRIMARY KEY,
  study_json LONGTEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS portfolio_media (
  filename VARCHAR(140) NOT NULL PRIMARY KEY,
  mime_type VARCHAR(80) NOT NULL,
  size_bytes INT UNSIGNED NOT NULL,
  bytes LONGBLOB NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS contact_submissions (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(256) NOT NULL,
  email VARCHAR(256) NOT NULL,
  message TEXT NOT NULL,
  remote_ip VARCHAR(64) NULL,
  delivery_status VARCHAR(32) NOT NULL DEFAULT 'sent',
  error_detail VARCHAR(255) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_contact_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
