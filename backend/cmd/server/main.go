package main

import (
	"fmt"
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
	"portfolio-api/internal/config"
	"portfolio-api/internal/handlers"
	"portfolio-api/internal/middleware"
	"portfolio-api/internal/models"
)

func main() {
	fmt.Println("==============================================================")
	fmt.Println("       ILHAM SAPUTRA PORTFOLIO - GOLANG REST API SERVER       ")
	fmt.Println("==============================================================")

	// 1. Memuat Konfigurasi (.env)
	cfg := config.LoadConfig()

	// 2. Menghubungkan ke Database PostgreSQL
	db, err := config.InitDB(cfg)
	if err != nil {
		log.Fatalf("❌ Gagal memulai server: database error: %v\n", err)
	}

	// Auto-migrate schema Profile agar kolom baru otomatis tersedia
	_ = db.AutoMigrate(&models.Profile{})

	// 3. Inisialisasi Gin Web Engine
	if cfg.AppEnv == "production" {
		gin.SetMode(gin.ReleaseMode)
	}
	r := gin.Default()

	// 4. Pasang Middleware (CORS & Recovery)
	r.Use(middleware.CORSMiddleware())

	// 5. Static Folder untuk file upload (gambar, CV)
	r.Static("/uploads", "./uploads")

	// 6. Inisialisasi Handlers Modular Per Section
	portfolioHandler := handlers.NewPortfolioHandler(db)
	authHandler := handlers.NewAuthHandler(db, cfg)
	heroHandler := handlers.NewHeroHandler(db)
	profileHandler := handlers.NewProfileHandler(db)
	educationHandler := handlers.NewEducationHandler(db)
	techHandler := handlers.NewTechHandler(db)
	experienceHandler := handlers.NewExperienceHandler(db)
	projectHandler := handlers.NewProjectHandler(db)
	messageHandler := handlers.NewMessageHandler(db)
	uploadHandler := handlers.NewUploadHandler()
	dashboardHandler := handlers.NewDashboardHandler(db)

	// 7. Pendaftaran Rute API
	// Rute Root Info
	r.GET("/", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"app":       "Ilham Saputra Portfolio REST API",
			"framework": "Golang (Gin) + GORM",
			"status":    "running",
			"docs":      "/api/portfolio",
		})
	})

	api := r.Group("/api")
	{
		// Health check
		api.GET("/health", func(c *gin.Context) {
			c.JSON(http.StatusOK, gin.H{
				"status":   "healthy",
				"database": "connected",
			})
		})

		// Rute Publik Portofolio
		api.GET("/portfolio", portfolioHandler.GetPortfolio)
		api.POST("/contact", portfolioHandler.SubmitContact)

		// Rute Autentikasi Admin & Captcha Angka
		auth := api.Group("/auth")
		{
			auth.GET("/captcha", authHandler.GetCaptcha)
			auth.POST("/login", authHandler.Login)
		}

		// Rute Terproteksi CMS Admin (Wajib JWT Bearer Token)
		// Memuat seluruh operasi CRUD Resource modular per section
		admin := api.Group("/admin", middleware.AuthMiddleware(cfg))
		{
			admin.GET("/me", authHandler.Me)
			admin.GET("/stats", dashboardHandler.GetStats)

			// Endpoint Upload File Gambar Universal (Cards, Avatars, Projects, Icons)
			admin.POST("/upload", uploadHandler.UploadImage)

			// 1. Section 1: TOP / HERO (4 Gambar Card & Tombol + Headline)
			admin.GET("/hero", heroHandler.GetHero)
			admin.PUT("/hero", heroHandler.UpdateHero)

			// 2. Section 2: ABOUT & SOSMED
			admin.GET("/profile", profileHandler.GetProfile)
			admin.PUT("/profile", profileHandler.UpdateProfile)

			// 3. Section 3: EDUCATION (CRUD Resource)
			admin.GET("/educations", educationHandler.GetEducations)
			admin.POST("/educations", educationHandler.CreateEducation)
			admin.PUT("/educations/:id", educationHandler.UpdateEducation)
			admin.DELETE("/educations/:id", educationHandler.DeleteEducation)

			// 4. Section 4: TECH STACK & CATEGORIES (CRUD Resource)
			admin.GET("/tech-categories", techHandler.GetTechCategories)
			admin.POST("/tech-categories", techHandler.CreateTechCategory)
			admin.GET("/tech-items", techHandler.GetTechItems)
			admin.POST("/tech-items", techHandler.CreateTechItem)
			admin.PUT("/tech-items/:id", techHandler.UpdateTechItem)
			admin.DELETE("/tech-items/:id", techHandler.DeleteTechItem)

			// 5. Section 5: EXPERIENCE (CRUD Resource)
			admin.GET("/experiences", experienceHandler.GetExperiences)
			admin.POST("/experiences", experienceHandler.CreateExperience)
			admin.PUT("/experiences/:id", experienceHandler.UpdateExperience)
			admin.DELETE("/experiences/:id", experienceHandler.DeleteExperience)

			// 6. Section 6: PROJECTS SHOWCASE (CRUD Resource)
			admin.GET("/projects", projectHandler.GetProjects)
			admin.POST("/projects", projectHandler.CreateProject)
			admin.PUT("/projects/:id", projectHandler.UpdateProject)
			admin.DELETE("/projects/:id", projectHandler.DeleteProject)

			// 7. Section 7: MESSAGES INBOX (CRUD Resource)
			admin.GET("/messages", messageHandler.GetMessages)
			admin.PUT("/messages/:id/read", messageHandler.MarkMessageRead)
			admin.DELETE("/messages/:id", messageHandler.DeleteMessage)
		}
	}

	// 8. Jalankan Server HTTP
	addr := fmt.Sprintf(":%s", cfg.Port)
	fmt.Println("\n==============================================================")
	fmt.Printf("🚀 Server Golang Gin aktif di: http://localhost%s\n", addr)
	fmt.Printf("📡 Endpoint Utama: http://localhost%s/api/portfolio\n", addr)
	fmt.Println("==============================================================")

	if err := r.Run(addr); err != nil {
		log.Fatalf("❌ Gagal menjalankan server pada %s: %v\n", addr, err)
	}
}

