package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
	"portfolio-api/internal/models"
)

// ProfileHandler mengelola data Section 2: ABOUT (Bio Lengkap, Avatar, & Tautan Sosmed)
type ProfileHandler struct {
	db *gorm.DB
}

func NewProfileHandler(db *gorm.DB) *ProfileHandler {
	return &ProfileHandler{db: db}
}

// GetProfile (Index - Ambil data profil lengkap)
func (h *ProfileHandler) GetProfile(c *gin.Context) {
	var profile models.Profile
	if err := h.db.First(&profile).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"success": false, "error": "Data profil belum tersedia"})
		return
	}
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
	c.JSON(http.StatusOK, gin.H{"success": true, "data": profile})
}

// UpdateProfile (Update - Perbarui data profil bio dan sosial media)
func (h *ProfileHandler) UpdateProfile(c *gin.Context) {
	var profile models.Profile
	if err := h.db.First(&profile).Error; err != nil {
		if err := c.ShouldBindJSON(&profile); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"success": false, "error": err.Error()})
			return
		}
		h.db.Create(&profile)
		c.JSON(http.StatusOK, gin.H{"success": true, "message": "Profil berhasil dibuat", "data": profile})
		return
	}

	if err := c.ShouldBindJSON(&profile); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"success": false, "error": err.Error()})
		return
	}

	h.db.Save(&profile)
	c.JSON(http.StatusOK, gin.H{"success": true, "message": "Profil berhasil diperbarui", "data": profile})
}

