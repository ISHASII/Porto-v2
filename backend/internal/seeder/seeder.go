package seeder

import (
	"encoding/json"
	"fmt"

	"portfolio-api/internal/models"

	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

// SeedAll menginisialisasi seluruh data bawaan dari portfolioData.ts ke PostgreSQL
func SeedAll(db *gorm.DB) error {
	fmt.Println("Memulai seeding data awal ke PostgreSQL:")

	if err := seedAdminUser(db); err != nil {
		return fmt.Errorf("gagal seeding user admin: %w", err)
	}

	if err := seedProfile(db); err != nil {
		return fmt.Errorf("gagal seeding profile: %w", err)
	}

	if err := seedEducation(db); err != nil {
		return fmt.Errorf("gagal seeding education: %w", err)
	}

	if err := seedTechStack(db); err != nil {
		return fmt.Errorf("gagal seeding tech stack: %w", err)
	}

	if err := seedExperience(db); err != nil {
		return fmt.Errorf("gagal seeding experience: %w", err)
	}

	if err := seedProjects(db); err != nil {
		return fmt.Errorf("gagal seeding projects: %w", err)
	}

	if err := seedSampleContactMessage(db); err != nil {
		return fmt.Errorf("gagal seeding sample message: %w", err)
	}

	return nil
}

func seedAdminUser(db *gorm.DB) error {
	var count int64
	db.Model(&models.User{}).Where("username = ?", "admin").Count(&count)
	if count > 0 {
		fmt.Println("  [SKIP] User admin sudah ada.")
		return nil
	}

	hashedPassword, err := bcrypt.GenerateFromPassword([]byte("password123"), bcrypt.DefaultCost)
	if err != nil {
		return err
	}

	admin := models.User{
		Username:     "admin",
		PasswordHash: string(hashedPassword),
	}

	if err := db.Create(&admin).Error; err != nil {
		return err
	}
	fmt.Println("  [OK] User admin berhasil dibuat: username='admin', password='password123'")
	return nil
}

func seedProfile(db *gorm.DB) error {
	var count int64
	db.Model(&models.Profile{}).Count(&count)
	if count > 0 {
		fmt.Println("  [SKIP] Data Profile sudah ada.")
		return nil
	}

	profile := models.Profile{
		Name:               "ILHAM SAPUTRA",
		Alias:              "CHiCO Engineering",
		Headline:           "Creative Software Engineer & UI/UX Specialist",
		Subheadline:        "Crafting high-performance web applications with rhythmic precision and delightful micro-interactions.",
		RoleCwhw:           "Creative Fullstack Developer",
		RoleChico:          "Frontend & UI/UX Specialist",
		BioShort:           "Passionate developer crafting modern web experiences, blending Japanese aesthetic precision with robust software engineering.",
		BioParagraph1:      "Saya adalah seorang pengembang perangkat lunak yang berdedikasi menciptakan antarmuka digital yang tidak hanya fungsional dan scalable, tetapi juga memiliki jiwa dan ritme estetika visual yang berkarakter.",
		BioParagraph2:      "Memadukan arsitektur kode bersih (Clean Architecture) dengan animasi mikro 60 FPS, saya memastikan setiap baris kode berkontribusi langsung pada pengalaman pengguna yang menyenangkan serta performa bisnis yang terukur.",
		AvailabilityStatus: "OPEN TO WORK / AVAILABLE FOR FREELANCE & FULLTIME OPPORTUNITIES",
		StatYearsVal:       "3+",
		StatYearsLabel:     "Years Experience",
		StatProjectsVal:    "15+",
		StatProjectsLabel:  "Completed Projects",
		HeroDevCard:        "/assets/img/kv/img_kv_cwhw_1.jpg",
		HeroChicoCard:      "/assets/img/kv/img_kv_chico_1.jpg",
		HeroDevBtn:         "/assets/img/kv/btn_kv_cwhw_1.jpg",
		HeroChicoBtn:       "/assets/img/kv/btn_kv_chico_1.jpg",
		DevAvatarUrl:       "/assets/img/kv/img_kv_cwhw_1.jpg",
		ChicoAvatarUrl:     "/assets/img/kv/img_kv_chico_1.jpg",
		ResumeUrl:          "/assets/resume.pdf",
		Location:           "Indonesia",
		Email:              "ilham.engineer@example.com",
		Whatsapp:           "+62 812-3456-7890",
		Github:             "https://github.com",
		Linkedin:           "https://linkedin.com",
		Instagram:          "https://instagram.com",
	}

	if err := db.Create(&profile).Error; err != nil {
		return err
	}
	fmt.Println("  [OK] Data Profile & Hero (Dual Persona) berhasil dibuat.")
	return nil
}

func seedEducation(db *gorm.DB) error {
	var count int64
	db.Model(&models.Education{}).Count(&count)
	if count > 0 {
		fmt.Println("  [SKIP] Data Education sudah ada.")
		return nil
	}

	edu := models.Education{
		Institution:   "Universitas Terkemuka (Indonesia)",
		Degree:        "Sarjana Komputer (S.Kom) — Teknik Informatika / Sistem Informasi",
		Period:        "2020 – 2024",
		Status:        "Graduated with Honors",
		GPA:           "GPA: 3.82 / 4.00 (Cum Laude)",
		Focus:         "Rekayasa Perangkat Lunak, Algoritma, & Arsitektur Web Terdistribusi",
		Thesis:        "Rancang Bangun Sistem Informasi Berbasis Web dengan Next.js & Microservices",
		Organization:  "Ketua Divisi Pengembangan Teknologi & Asisten Laboratorium Komputer",
		Certification: "Web Application Specialist & Cloud Computing Fundamentals",
		SortOrder:     1,
	}

	if err := db.Create(&edu).Error; err != nil {
		return err
	}
	fmt.Println("  [OK] Data Education berhasil dibuat.")
	return nil
}

func seedTechStack(db *gorm.DB) error {
	var catCount int64
	db.Model(&models.TechCategory{}).Count(&catCount)
	if catCount == 0 {
		categories := []models.TechCategory{
			{Key: "frontend", Name: "Frontend", NameJp: "フロントエンド", SortOrder: 1},
			{Key: "backend", Name: "Backend", NameJp: "バックエンド", SortOrder: 2},
			{Key: "database", Name: "Database", NameJp: "データベース", SortOrder: 3},
			{Key: "tools", Name: "Tools & DevOps", NameJp: "ツール & クラウド", SortOrder: 4},
		}

		for i := range categories {
			if err := db.Create(&categories[i]).Error; err != nil {
				return err
			}
		}
	}

	var stackCount int64
	db.Model(&models.TechStack{}).Count(&stackCount)
	if stackCount > 0 {
		fmt.Println("  [SKIP] Data Tech Stack sudah ada.")
		return nil
	}

	var categories []models.TechCategory
	db.Find(&categories)
	catMap := make(map[string]uint)
	for _, c := range categories {
		catMap[c.Key] = c.ID
	}

	skills := []models.TechStack{
		{
			CategoryID:  catMap["frontend"],
			CategoryKey: "frontend",
			Name:        "Next.js & React 18",
			Level:       "Mastery / Core",
			Description: "SSR, SSG, Server Actions, App Router, dan arsitektur komponen modular performa tinggi.",
			IsFeatured:  true,
			SortOrder:   1,
		},
		{
			CategoryID:  catMap["frontend"],
			CategoryKey: "frontend",
			Name:        "TypeScript",
			Level:       "Advanced",
			Description: "Strict type safety, generic interfaces, and robust contract-driven web applications.",
			IsFeatured:  true,
			SortOrder:   2,
		},
		{
			CategoryID:  catMap["frontend"],
			CategoryKey: "frontend",
			Name:        "Tailwind CSS & CSS Modules",
			Level:       "Advanced",
			Description: "Responsive design, GPU-accelerated keyframe animation, design systems, and fluid layouts.",
			IsFeatured:  true,
			SortOrder:   3,
		},
		{
			CategoryID:  catMap["backend"],
			CategoryKey: "backend",
			Name:        "Golang (Gin Framework)",
			Level:       "High Performance",
			Description: "RESTful API, concurrent microservices, GORM, and JWT secured backend architecture.",
			IsFeatured:  true,
			SortOrder:   4,
		},
		{
			CategoryID:  catMap["backend"],
			CategoryKey: "backend",
			Name:        "Node.js & Express / NestJS",
			Level:       "Proficient",
			Description: "RESTful API, WebSockets real-time communication, authentication, and backend services.",
			IsFeatured:  true,
			SortOrder:   5,
		},
		{
			CategoryID:  catMap["database"],
			CategoryKey: "database",
			Name:        "PostgreSQL & GORM / Prisma",
			Level:       "Proficient",
			Description: "Relational database schema modeling, indexing optimization, migrations, and ACID queries.",
			IsFeatured:  true,
			SortOrder:   6,
		},
		{
			CategoryID:  catMap["tools"],
			CategoryKey: "tools",
			Name:        "Git & Docker DevOps",
			Level:       "Proficient",
			Description: "Version control workflows, CI/CD pipeline automation, and containerized development.",
			IsFeatured:  true,
			SortOrder:   7,
		},
	}

	for _, s := range skills {
		if err := db.Create(&s).Error; err != nil {
			return err
		}
	}
	fmt.Printf("  [OK] %d Kategori dan %d Item Tech Stack berhasil dibuat.\n", len(categories), len(skills))
	return nil
}

func seedExperience(db *gorm.DB) error {
	var count int64
	db.Model(&models.Experience{}).Count(&count)
	if count > 0 {
		fmt.Println("  [SKIP] Data Experience sudah ada.")
		return nil
	}

	resp1, _ := json.Marshal([]string{
		"Mengembangkan 8+ modul web interaktif dengan Next.js App Router dan TypeScript, mempercepat load time sebesar 42%.",
		"Mengimplementasikan sistem desain berbasis komponen atomik dengan CSS Modules dan Tailwind CSS.",
		"Mengintegrasikan pipeline CI/CD otomatis serta containerization Docker untuk deployment tanpa downtime.",
	})
	tech1, _ := json.Marshal([]string{"Next.js", "React", "TypeScript", "Golang", "PostgreSQL", "Docker"})

	resp2, _ := json.Marshal([]string{
		"Membangun dashboard visualisasi data interaktif dengan chart grafis responsif dan animasi transisi halus.",
		"Membantu migrasi codebase legacy JavaScript ke TypeScript modern dengan coverage 90%+ type check.",
	})
	tech2, _ := json.Marshal([]string{"React", "JavaScript (ES6+)", "Tailwind CSS", "REST API", "Figma"})

	experiences := []models.Experience{
		{
			Company:          "Tech Solutions Studio",
			Role:             "Fullstack Software Engineer",
			Period:           "Januari 2023 – Sekarang",
			Type:             "Full-time / Hybrid",
			Location:         "Jakarta, Indonesia",
			Summary:          "Memimpin arsitektur antarmuka frontend dan integrasi API skala enterprise untuk platform klien global.",
			Responsibilities: string(resp1),
			Technologies:     string(tech1),
			SortOrder:        1,
		},
		{
			Company:          "Digital Innovation Lab",
			Role:             "Frontend Developer Intern",
			Period:           "Agustus 2022 – Desember 2022",
			Type:             "Internship",
			Location:         "Bandung, Indonesia",
			Summary:          "Mengembangkan prototype produk inovatif dan dashboard analitik interaktif berbasis React.",
			Responsibilities: string(resp2),
			Technologies:     string(tech2),
			SortOrder:        2,
		},
	}

	for _, e := range experiences {
		if err := db.Create(&e).Error; err != nil {
			return err
		}
	}
	fmt.Printf("  [OK] %d Data Experience berhasil dibuat.\n", len(experiences))
	return nil
}

func seedProjects(db *gorm.DB) error {
	var count int64
	db.Model(&models.Project{}).Count(&count)
	if count > 0 {
		fmt.Println("  [SKIP] Data Projects sudah ada.")
		return nil
	}

	tags1, _ := json.Marshal([]string{"Next.js 14", "TypeScript", "CSS Modules", "Golang API", "PostgreSQL"})
	tags2, _ := json.Marshal([]string{"React", "Golang", "PostgreSQL", "GORM", "Tailwind"})
	tags3, _ := json.Marshal([]string{"Next.js", "Stripe", "Zustand", "Framer Motion"})

	projects := []models.Project{
		{
			Slug:      "portfolio-music",
			Title:     "CHiCO-Inspired Musical Portfolio",
			Category:  "Creative Engineering",
			Tagline:   "J-Pop Themed Interactive Developer Portfolio",
			Summary:   "Portofolio kreatif performa tinggi 60 FPS dengan arsitektur dual-persona, audio-visual micro-interactions, dan 3D theater carousel.",
			Thumbnail: "/assets/img/kv/img_kv_cwhw_1.jpg",
			DemoUrl:   "https://github.com/ilham",
			RepoUrl:   "https://github.com/ilham/portofolio-new",
			YoutubeId: "F2o_K0e_UuE",
			Tags:      string(tags1),
			SortOrder: 1,
		},
		{
			Slug:      "saas-dashboard",
			Title:     "Enterprise Analytics Dashboard",
			Category:  "Fullstack Web App",
			Tagline:   "Real-time Metrics & Workspace Management",
			Summary:   "Platform analitik cloud modern dengan integrasi database terdistribusi, visualisasi data interaktif, dan kontrol akses berbasis peran (RBAC).",
			Thumbnail: "/assets/img/kv/img_kv_chico_1.jpg",
			DemoUrl:   "https://github.com/ilham",
			RepoUrl:   "https://github.com/ilham",
			YoutubeId: "dQw4w9WgXcQ",
			Tags:      string(tags2),
			SortOrder: 2,
		},
		{
			Slug:      "e-commerce-hub",
			Title:     "Pastel Lifestyle Commerce",
			Category:  "E-Commerce Platform",
			Tagline:   "Fast, Accessible, & Delightful Shopping Experience",
			Summary:   "Aplikasi belanja modern dengan checkout instan, filter produk multi-kriteria cerdas, serta performa Lighthouse 98/100.",
			Thumbnail: "/assets/img/project_lofi_dev.jpg",
			DemoUrl:   "https://github.com/ilham",
			RepoUrl:   "https://github.com/ilham",
			Tags:      string(tags3),
			SortOrder: 3,
		},
	}

	for _, p := range projects {
		if err := db.Create(&p).Error; err != nil {
			return err
		}
	}
	fmt.Printf("  [OK] %d Data Projects berhasil dibuat.\n", len(projects))
	return nil
}

func seedSampleContactMessage(db *gorm.DB) error {
	var count int64
	db.Model(&models.ContactMessage{}).Count(&count)
	if count > 0 {
		return nil
	}

	sample := models.ContactMessage{
		Name:    "Budi Pratama (Recruiter)",
		Email:   "budi.recruiter@example.com",
		Subject: "Peluang Kerja Sama Fullstack Engineer",
		Message: "Halo Ilham, saya melihat portofolio Anda dan sangat terkesan dengan desain serta implementasi Next.js dan backend Golang-nya. Apakah Anda terbuka untuk jadwal wawancara teknis?",
		IsRead:  false,
	}

	if err := db.Create(&sample).Error; err != nil {
		return err
	}
	fmt.Println("  [OK] Contoh pesan masuk (Inbox) berhasil dibuat.")
	return nil
}
