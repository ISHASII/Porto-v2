package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
	"portfolio-api/internal/models"
)

// ExperienceHandler mengelola operasi CRUD Section 5: EXPERIENCE
type ExperienceHandler struct {
	db *gorm.DB
}

func NewExperienceHandler(db *gorm.DB) *ExperienceHandler {
	return &ExperienceHandler{db: db}
}

// GetExperiences (Index - Ambil semua riwayat pengalaman kerja)
func (h *ExperienceHandler) GetExperiences(c *gin.Context) {
	var experiences []models.Experience
	h.db.Order("sort_order asc, id desc").Find(&experiences)
	c.JSON(http.StatusOK, gin.H{"success": true, "data": experiences})
}

// CreateExperience (Store - Simpan pengalaman kerja baru)
func (h *ExperienceHandler) CreateExperience(c *gin.Context) {
	var exp models.Experience
	if err := c.ShouldBindJSON(&exp); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"success": false, "error": err.Error()})
		return
	}

	if err := h.db.Create(&exp).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"success": false, "error": "Gagal menyimpan pengalaman kerja"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"success": true, "message": "Pengalaman kerja berhasil ditambahkan", "data": exp})
}

// UpdateExperience (Update - Perbarui pengalaman kerja)
func (h *ExperienceHandler) UpdateExperience(c *gin.Context) {
	id := c.Param("id")
	var existingExp models.Experience
	if err := h.db.First(&existingExp, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"success": false, "error": "Pengalaman kerja tidak ditemukan"})
		return
	}

	var input models.Experience
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"success": false, "error": err.Error()})
		return
	}

	existingExp.Company = input.Company
	existingExp.Role = input.Role
	existingExp.Period = input.Period
	existingExp.Type = input.Type
	existingExp.Location = input.Location
	existingExp.Summary = input.Summary
	existingExp.Responsibilities = input.Responsibilities
	existingExp.Technologies = input.Technologies
	if input.SortOrder != 0 {
		existingExp.SortOrder = input.SortOrder
	}

	if err := h.db.Save(&existingExp).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"success": false, "error": "Gagal memperbarui pengalaman kerja"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"success": true, "message": "Pengalaman kerja berhasil diperbarui", "data": existingExp})
}

// DeleteExperience (Destroy - Hapus pengalaman kerja)
func (h *ExperienceHandler) DeleteExperience(c *gin.Context) {
	id := c.Param("id")
	if err := h.db.Delete(&models.Experience{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"success": false, "error": "Gagal menghapus pengalaman kerja"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"success": true, "message": "Pengalaman kerja berhasil dihapus"})
}

