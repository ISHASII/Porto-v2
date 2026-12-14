package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
	"portfolio-api/internal/models"
)

// EducationHandler mengelola operasi CRUD Section 3: EDUCATION
type EducationHandler struct {
	db *gorm.DB
}

func NewEducationHandler(db *gorm.DB) *EducationHandler {
	return &EducationHandler{db: db}
}

// GetEducations (Index - Ambil semua riwayat pendidikan)
func (h *EducationHandler) GetEducations(c *gin.Context) {
	var educations []models.Education
	h.db.Order("sort_order asc, id desc").Find(&educations)
	c.JSON(http.StatusOK, gin.H{"success": true, "data": educations})
}

// CreateEducation (Store - Simpan pendidikan baru)
func (h *EducationHandler) CreateEducation(c *gin.Context) {
	var edu models.Education
	if err := c.ShouldBindJSON(&edu); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"success": false, "error": err.Error()})
		return
	}

	if err := h.db.Create(&edu).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"success": false, "error": "Gagal menyimpan pendidikan"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"success": true, "message": "Riwayat pendidikan berhasil ditambahkan", "data": edu})
}

// UpdateEducation (Update - Perbarui pendidikan berdasar ID)
func (h *EducationHandler) UpdateEducation(c *gin.Context) {
	id := c.Param("id")
	var existingEdu models.Education
	if err := h.db.First(&existingEdu, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"success": false, "error": "Data pendidikan tidak ditemukan"})
		return
	}

	var input models.Education
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"success": false, "error": err.Error()})
		return
	}

	existingEdu.Degree = input.Degree
	existingEdu.Period = input.Period
	existingEdu.Status = input.Status
	existingEdu.GPA = input.GPA
	existingEdu.Focus = input.Focus
	existingEdu.Thesis = input.Thesis
	existingEdu.Certification = input.Certification
	existingEdu.Institution = input.Institution
	if input.Organization != "" {
		existingEdu.Organization = input.Organization
	}
	if input.SortOrder != 0 {
		existingEdu.SortOrder = input.SortOrder
	}

	if err := h.db.Save(&existingEdu).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"success": false, "error": "Gagal memperbarui data"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"success": true, "message": "Data pendidikan berhasil diperbarui", "data": existingEdu})
}

// DeleteEducation (Destroy - Hapus pendidikan berdasar ID)
func (h *EducationHandler) DeleteEducation(c *gin.Context) {
	id := c.Param("id")
	if err := h.db.Delete(&models.Education{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"success": false, "error": "Gagal menghapus data"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"success": true, "message": "Data pendidikan berhasil dihapus"})
}

