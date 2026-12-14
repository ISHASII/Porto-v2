package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
	"portfolio-api/internal/models"
)

// DashboardHandler mengelola statistik agregat dan health status untuk Ringkasan Admin
type DashboardHandler struct {
	db *gorm.DB
}

func NewDashboardHandler(db *gorm.DB) *DashboardHandler {
	return &DashboardHandler{db: db}
}

// GetStats menyajikan angka ringkasan data di database
func (h *DashboardHandler) GetStats(c *gin.Context) {
	var projectsCount int64
	var skillsCount int64
	var experienceCount int64
	var unreadMessages int64

	h.db.Model(&models.Project{}).Count(&projectsCount)
	h.db.Model(&models.TechStack{}).Count(&skillsCount)
	h.db.Model(&models.Experience{}).Count(&experienceCount)
	h.db.Model(&models.ContactMessage{}).Where("is_read = ?", false).Count(&unreadMessages)

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data": gin.H{
			"projects_count":   projectsCount,
			"skills_count":     skillsCount,
			"experience_count": experienceCount,
			"unread_messages":  unreadMessages,
		},
	})
}

