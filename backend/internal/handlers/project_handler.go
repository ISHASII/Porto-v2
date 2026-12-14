package handlers

import (
	"fmt"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
	"portfolio-api/internal/models"
)

// ProjectHandler mengelola operasi CRUD Section 6: PROJECTS SHOWCASE
type ProjectHandler struct {
	db *gorm.DB
}

func NewProjectHandler(db *gorm.DB) *ProjectHandler {
	return &ProjectHandler{db: db}
}

type ProjectRequest struct {
	Slug         string `json:"slug"`
	Title        string `json:"title" binding:"required"`
	Category     string `json:"category"`
	Tagline      string `json:"tagline"`
	Summary      string `json:"summary"`
	Thumbnail    string `json:"thumbnail"`
	DemoUrl      string `json:"demo_url"`
	DemoUrlAlt   string `json:"demoUrl"`
	RepoUrl      string `json:"repo_url"`
	RepoUrlAlt   string `json:"repoUrl"`
	YoutubeId    string `json:"youtube_id"`
	YoutubeIdAlt string `json:"youtubeId"`
	Tags         string `json:"tags"`
	SortOrder    int    `json:"sort_order"`
}

func (r *ProjectRequest) ToModel() models.Project {
	demo := r.DemoUrl
	if demo == "" {
		demo = r.DemoUrlAlt
	}
	repo := r.RepoUrl
	if repo == "" {
		repo = r.RepoUrlAlt
	}
	yt := r.YoutubeId
	if yt == "" {
		yt = r.YoutubeIdAlt
	}

	slug := strings.TrimSpace(r.Slug)
	if slug == "" {
		cleanTitle := strings.ToLower(strings.TrimSpace(r.Title))
		cleanTitle = strings.ReplaceAll(cleanTitle, " ", "-")
		slug = fmt.Sprintf("%s-%d", cleanTitle, time.Now().Unix()%10000)
	}

	return models.Project{
		Slug:      slug,
		Title:     strings.TrimSpace(r.Title),
		Category:  strings.TrimSpace(r.Category),
		Tagline:   strings.TrimSpace(r.Tagline),
		Summary:   strings.TrimSpace(r.Summary),
		Thumbnail: strings.TrimSpace(r.Thumbnail),
		DemoUrl:   strings.TrimSpace(demo),
		RepoUrl:   strings.TrimSpace(repo),
		YoutubeId: strings.TrimSpace(yt),
		Tags:      strings.TrimSpace(r.Tags),
		SortOrder: r.SortOrder,
	}
}

// GetProjects (Index - Ambil semua proyek showcase)
func (h *ProjectHandler) GetProjects(c *gin.Context) {
	var projects []models.Project
	h.db.Order("sort_order asc, id desc").Find(&projects)
	c.JSON(http.StatusOK, gin.H{"success": true, "data": projects})
}

// CreateProject (Store - Simpan proyek baru)
func (h *ProjectHandler) CreateProject(c *gin.Context) {
	var req ProjectRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"success": false, "error": err.Error()})
		return
	}

	proj := req.ToModel()
	if err := h.db.Create(&proj).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"success": false, "error": "Gagal menyimpan proyek: " + err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"success": true, "message": "Proyek showcase berhasil ditambahkan", "data": proj})
}

// UpdateProject (Update - Perbarui proyek)
func (h *ProjectHandler) UpdateProject(c *gin.Context) {
	id := c.Param("id")
	var existing models.Project
	if err := h.db.First(&existing, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"success": false, "error": "Proyek tidak ditemukan"})
		return
	}

	var req ProjectRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"success": false, "error": err.Error()})
		return
	}

	updated := req.ToModel()
	existing.Title = updated.Title
	if req.Slug != "" {
		existing.Slug = updated.Slug
	}
	existing.Category = updated.Category
	existing.Tagline = updated.Tagline
	existing.Summary = updated.Summary
	existing.Thumbnail = updated.Thumbnail
	existing.DemoUrl = updated.DemoUrl
	existing.RepoUrl = updated.RepoUrl
	existing.YoutubeId = updated.YoutubeId
	existing.Tags = updated.Tags
	if updated.SortOrder != 0 {
		existing.SortOrder = updated.SortOrder
	}

	if err := h.db.Save(&existing).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"success": false, "error": "Gagal memperbarui proyek: " + err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"success": true, "message": "Proyek showcase berhasil diperbarui", "data": existing})
}

// DeleteProject (Destroy - Hapus proyek)
func (h *ProjectHandler) DeleteProject(c *gin.Context) {
	id := c.Param("id")
	if err := h.db.Delete(&models.Project{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"success": false, "error": "Gagal menghapus proyek"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"success": true, "message": "Proyek showcase berhasil dihapus"})
}


