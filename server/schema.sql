CREATE TABLE IF NOT EXISTS portal_lock (id INT PRIMARY KEY) ENGINE=InnoDB;
INSERT IGNORE INTO portal_lock VALUES(1);
CREATE TABLE IF NOT EXISTS portal_rows (
 scope_name VARCHAR(16) NOT NULL, table_name VARCHAR(100) NOT NULL, row_no INT UNSIGNED NOT NULL, cells JSON NOT NULL,
 PRIMARY KEY(scope_name,table_name,row_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;
CREATE TABLE IF NOT EXISTS portal_sessions (
 token_hash CHAR(64) PRIMARY KEY, email VARCHAR(254) NOT NULL, role VARCHAR(64) NOT NULL, designation VARCHAR(255) NOT NULL,
 expires_at DATETIME NOT NULL, INDEX(expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS portal_tables (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, scope_name VARCHAR(16) NOT NULL, table_name VARCHAR(100) NOT NULL,
 UNIQUE KEY(scope_name,table_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;
INSERT IGNORE INTO portal_tables(scope_name,table_name) SELECT DISTINCT scope_name,table_name FROM portal_rows;
