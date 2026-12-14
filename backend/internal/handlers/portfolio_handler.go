package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
	"portfolio-api/internal/models"
)

type PortfolioHandler struct {
	db *gorm.DB
}

func NewPortfolioHandler(db *gorm.DB) *PortfolioHandler {
	return &PortfolioHandler{db: db}
}

// GetPortfolio menyajikan seluruh data 7 section portofolio dinamis dari PostgreSQL
func (h *PortfolioHandler) GetPortfolio(c *gin.Context) {
	var profile models.Profile
	h.db.First(&profile)

	// Fallback jika belum tersetting di DB
	if profile.HeroDevCard == "" {
		profile.HeroDevCard = "/assets/img/kv/img_kv_cwhw_1.jpg"
	}
	if profile.HeroChicoCard == "" {
		profile.HeroChicoCard = "/assets/img/kv/img_kv_chico_1.jpg"
	}
	if profile.HeroDevBtn == "" {
		profile.HeroDevBtn = "/assets/img/kv/btn_kv_cwhw_1.jpg"
	}
	if profile.HeroChicoBtn == "" {
		profile.HeroChicoBtn = "/assets/img/kv/btn_kv_chico_1.jpg"
	}
	if profile.HeroBanner1 == "" {
		profile.HeroBanner1 = "/assets/img/project_lofi_dev.jpg"
	}
	if profile.HeroBanner2 == "" {
		profile.HeroBanner2 = "/assets/img/project_daytime_dev.jpg"
	}

	// Fallback 2 Card Statistik Section 2 (About Me)
	if profile.StatYearsVal == "" {
		profile.StatYearsVal = "3+"
	}
	if profile.StatYearsLabel == "" {
		profile.StatYearsLabel = "Years Experience"
	}
	if profile.StatProjectsVal == "" {
		profile.StatProjectsVal = "15+"
	}
	if profile.StatProjectsLabel == "" {
		profile.StatProjectsLabel = "Completed Projects"
	}

	var educations []models.Education
	h.db.Order("sort_order asc").Find(&educations)

	var techCategories []models.TechCategory
	h.db.Preload("Items", func(db *gorm.DB) *gorm.DB {
		return db.Order("sort_order asc")
	}).Order("sort_order asc").Find(&techCategories)

	var experiences []models.Experience
	h.db.Order("sort_order asc").Find(&experiences)

	var projects []models.Project
	h.db.Order("sort_order asc").Find(&projects)

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Data portofolio berhasil diambil",
		"data": gin.H{
			"profile":         profile,
			"educations":      educations,
			"tech_categories": techCategories,
			"experiences":     experiences,
			"projects":        projects,
		},
	})
}

// SubmitContact menerima pesan kontak dari form publik
func (h *PortfolioHandler) SubmitContact(c *gin.Context) {
	var req struct {
		Name    string `json:"name" binding:"required"`
		Email   string `json:"email" binding:"required,email"`
		Subject string `json:"subject"`
		Message string `json:"message" binding:"required"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"error":   "Harap isi seluruh field formulir dengan benar",
		})
		return
	}

	msg := models.ContactMessage{
		Name:    req.Name,
		Email:   req.Email,
		Subject: req.Subject,
		Message: req.Message,
		IsRead:  false,
	}

	if err := h.db.Create(&msg).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"error":   "Gagal menyimpan pesan ke database",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Pesan Anda berhasil dikirim! Terima kasih telah menghubungi saya.",
	})
}

