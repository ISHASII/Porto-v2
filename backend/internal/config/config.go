package config

import (
	"fmt"
	"os"

	"github.com/joho/godotenv"
)

// Config menampung seluruh variabel konfigurasi aplikasi
type Config struct {
	Port         string
	AppEnv       string
	DBConnection string
	DBHost       string
	DBPort       string
	DBUser       string
	DBPassword   string
	DBName       string
	DBSSLMode    string
	DBTimeZone   string
	JWTSecret    string
}

// LoadConfig memuat konfigurasi dari file .env dengan fallback default yang aman
func LoadConfig() *Config {
	// Coba load .env dari direktori saat ini atau direktori induk (untuk CLI di folder cmd/)
	_ = godotenv.Load(".env")
	_ = godotenv.Load("../.env")
	_ = godotenv.Load("../../.env")

	return &Config{
		Port:         getEnv("PORT", "8080"),
		AppEnv:       getEnv("APP_ENV", "local"),
		DBConnection: getEnv("DB_CONNECTION", "pgsql"),
		DBHost:       getEnv("DB_HOST", "localhost"),
		DBPort:       getEnv("DB_PORT", "5432"),
		DBUser:       getEnv("DB_USER", "postgres"),
		DBPassword:   getEnv("DB_PASSWORD", "postgres"),
		DBName:       getEnv("DB_NAME", "portfolio_db"),
		DBSSLMode:    getEnv("DB_SSLMODE", "disable"),
		DBTimeZone:   getEnv("DB_TIMEZONE", "Asia/Jakarta"),
		JWTSecret:    getEnv("JWT_SECRET", "super_secret_jwt_key_ilham_portfolio_2026"),
	}
}

// DSN mengembalikan Data Source Name untuk GORM PostgreSQL
func (c *Config) DSN() string {
	return fmt.Sprintf(
		"host=%s user=%s password=%s dbname=%s port=%s sslmode=%s TimeZone=%s",
		c.DBHost, c.DBUser, c.DBPassword, c.DBName, c.DBPort, c.DBSSLMode, c.DBTimeZone,
	)
}

// AdminDSN mengembalikan DSN ke database default 'postgres' untuk keperluan auto-create database
func (c *Config) AdminDSN() string {
	return fmt.Sprintf(
		"host=%s user=%s password=%s dbname=postgres port=%s sslmode=%s TimeZone=%s",
		c.DBHost, c.DBUser, c.DBPassword, c.DBPort, c.DBSSLMode, c.DBTimeZone,
	)
}

func getEnv(key, fallback string) string {
	if val := os.Getenv(key); val != "" {
		return val
	}
	return fallback
}

