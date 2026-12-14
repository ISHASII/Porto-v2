package config

import (
	"fmt"
	"time"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
)

// InitDB menginisialisasi koneksi GORM ke PostgreSQL dan mengatur connection pooling
func InitDB(cfg *Config) (*gorm.DB, error) {
	// Pastikan database target tersedia (auto-create jika belum ada)
	ensureDatabaseExists(cfg)

	// Buka koneksi ke database target
	db, err := gorm.Open(postgres.Open(cfg.DSN()), &gorm.Config{
		Logger: logger.Default.LogMode(logger.Warn),
	})
	if err != nil {
		return nil, fmt.Errorf("koneksi PostgreSQL gagal (%s:%s): %w", cfg.DBHost, cfg.DBPort, err)
	}

	// Atur Connection Pooling untuk stabilitas dan performa
	sqlDB, err := db.DB()
	if err != nil {
		return nil, err
	}

	sqlDB.SetMaxIdleConns(10)
	sqlDB.SetMaxOpenConns(50)
	sqlDB.SetConnMaxLifetime(time.Hour)

	return db, nil
}

// ensureDatabaseExists memeriksa apakah database target sudah ada di PostgreSQL, jika belum akan dibuat otomatis
func ensureDatabaseExists(cfg *Config) {
	adminGorm, err := gorm.Open(postgres.Open(cfg.AdminDSN()), &gorm.Config{
		Logger: logger.Default.LogMode(logger.Silent),
	})
	if err != nil {
		// Jika tidak bisa konek ke admin postgres, lanjutkan dan biarkan koneksi utama melaporkan errornya
		return
	}

	var count int64
	adminGorm.Raw("SELECT count(*) FROM pg_database WHERE datname = ?", cfg.DBName).Scan(&count)
	if count == 0 {
		fmt.Printf("Database '%s' belum ditemukan di PostgreSQL lokal.\n", cfg.DBName)
		fmt.Printf("Sedang membuat database '%s' secara otomatis...\n", cfg.DBName)
		res := adminGorm.Exec(fmt.Sprintf("CREATE DATABASE %s;", cfg.DBName))
		if res.Error == nil {
			fmt.Printf("Database '%s' berhasil dibuat!\n", cfg.DBName)
		}
	}
}
