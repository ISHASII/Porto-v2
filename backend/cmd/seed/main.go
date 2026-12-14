package main

import (
	"fmt"
	"log"
	"os"

	"portfolio-api/internal/config"
	"portfolio-api/internal/seeder"
)

func main() {
	fmt.Println("==============================================================")
	fmt.Println("         ILHAM SAPUTRA PORTFOLIO - DATABASE SEEDER (GORM)      ")
	fmt.Println("==============================================================")

	cfg := config.LoadConfig()
	fmt.Printf("Menghubungkan ke PostgreSQL: %s@%s:%s/%s ...\n\n", cfg.DBUser, cfg.DBHost, cfg.DBPort, cfg.DBName)

	db, err := config.InitDB(cfg)
	if err != nil {
		log.Fatalf("❌ Error koneksi database: %v\nPeriksa apakah service PostgreSQL lokal sudah berjalan dan password di backend/.env sudah benar.\n", err)
		os.Exit(1)
	}

	if err := seeder.SeedAll(db); err != nil {
		log.Fatalf("❌ Gagal seeding data: %v\n", err)
	}

	fmt.Println("\n==============================================================")
	fmt.Println("✓ Seluruh data awal portofolio berhasil dimasukkan ke PostgreSQL!")
	fmt.Println("  Akun Admin Default:")
	fmt.Println("  - Username: admin")
	fmt.Println("  - Password: password123")
	fmt.Println("==============================================================")
}

