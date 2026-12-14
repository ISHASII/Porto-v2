package main

import (
	"fmt"
	"log"
	"os"

	"portfolio-api/internal/config"
	"portfolio-api/internal/models"
)

func main() {
	fmt.Println("==============================================================")
	fmt.Println("       ILHAM SAPUTRA PORTFOLIO - DATABASE MIGRATION (GORM)     ")
	fmt.Println("==============================================================")

	cfg := config.LoadConfig()
	fmt.Printf("Menghubungkan ke PostgreSQL: %s@%s:%s/%s ...\n\n", cfg.DBUser, cfg.DBHost, cfg.DBPort, cfg.DBName)

	db, err := config.InitDB(cfg)
	if err != nil {
		log.Fatalf("Error koneksi database: %v\nPeriksa apakah service PostgreSQL lokal sudah berjalan dan password di backend/.env sudah benar.\n", err)
		os.Exit(1)
	}

	fmt.Println("Memulai migrasi skema tabel ke PostgreSQL:")

	tables := []struct {
		name  string
		model interface{}
	}{
		{"users (Akun Admin)", &models.User{}},
		{"profiles (Hero & About Me)", &models.Profile{}},
		{"educations (Pendidikan)", &models.Education{}},
		{"tech_categories (Kategori Tech Stack)", &models.TechCategory{}},
		{"tech_stacks (Keahlian & Teknologi)", &models.TechStack{}},
		{"experiences (Riwayat Karier)", &models.Experience{}},
		{"projects (Showcase Proyek)", &models.Project{}},
		{"contact_messages (Pesan Masuk)", &models.ContactMessage{}},
	}

	for _, t := range tables {
		if err := db.AutoMigrate(t.model); err != nil {
			log.Fatalf("Gagal migrasi tabel '%s': %v\n", t.name, err)
		}
		fmt.Printf("  [OK] Tabel '%s' berhasil dimigrasi\n", t.name)
	}

	fmt.Println("\n==============================================================")
	fmt.Println("✓ Seluruh tabel berhasil dimigrasi ke PostgreSQL lokal!")
	fmt.Println("  Selanjutnya, jalankan seeder untuk mengisi data:")
	fmt.Println("  -> go run cmd/seed/main.go")
	fmt.Println("==============================================================")
}
