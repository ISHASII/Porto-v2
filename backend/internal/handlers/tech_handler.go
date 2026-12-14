package handlers

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
	"portfolio-api/internal/models"
)

// TechHandler mengelola operasi CRUD Section 4: TECH STACK & CATEGORIES
type TechHandler struct {
	db *gorm.DB
}

func NewTechHandler(db *gorm.DB) *TechHandler {
	return &TechHandler{db: db}
}

// GetTechCategories (Index - Ambil semua kategori beserta item stack)
func (h *TechHandler) GetTechCategories(c *gin.Context) {
	var categories []models.TechCategory
	h.db.Preload("Items", func(db *gorm.DB) *gorm.DB {
		return db.Order("sort_order asc, id desc")
	}).Order("sort_order asc, id asc").Find(&categories)

	c.JSON(http.StatusOK, gin.H{"success": true, "data": categories})
}

// GetTechItems (Index - Ambil semua keahlian teknologi)
func (h *TechHandler) GetTechItems(c *gin.Context) {
	var items []models.TechStack
	h.db.Order("sort_order asc, id desc").Find(&items)
	c.JSON(http.StatusOK, gin.H{"success": true, "data": items})
}

// CreateTechCategory (Store - Tambah kategori teknologi baru)
func (h *TechHandler) CreateTechCategory(c *gin.Context) {
	var cat models.TechCategory
	if err := c.ShouldBindJSON(&cat); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"success": false, "error": err.Error()})
		return
	}

	if err := h.db.Create(&cat).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"success": false, "error": "Gagal membuat kategori teknologi"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"success": true, "message": "Kategori teknologi berhasil dibuat", "data": cat})
}

// CreateTechItem (Store - Simpan item teknologi baru)
func (h *TechHandler) CreateTechItem(c *gin.Context) {
	var item models.TechStack
	if err := c.ShouldBindJSON(&item); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"success": false, "error": err.Error()})
		return
	}

	item.CategoryKey = strings.ToLower(strings.TrimSpace(item.CategoryKey))
	if item.CategoryKey == "" {
		item.CategoryKey = "frontend"
	}

	if item.CategoryID == 0 {
		var cat models.TechCategory
		if err := h.db.Where("LOWER(key) = ?", item.CategoryKey).First(&cat).Error; err == nil {
			item.CategoryID = cat.ID
		} else {
			var defaultCat models.TechCategory
			if err := h.db.First(&defaultCat).Error; err == nil {
				item.CategoryID = defaultCat.ID
			}
		}
	}

	if err := h.db.Create(&item).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"success": false, "error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"success": true, "message": "Keahlian teknologi berhasil ditambahkan", "data": item})
}

// UpdateTechItem (Update - Perbarui keahlian teknologi)
func (h *TechHandler) UpdateTechItem(c *gin.Context) {
	id := c.Param("id")
	var existingItem models.TechStack
	if err := h.db.First(&existingItem, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"success": false, "error": "Item teknologi tidak ditemukan"})
		return
	}

	var input models.TechStack
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"success": false, "error": err.Error()})
		return
	}

	existingItem.Name = input.Name
	existingItem.Description = input.Description
	if input.CategoryKey != "" {
		existingItem.CategoryKey = strings.ToLower(strings.TrimSpace(input.CategoryKey))
		var cat models.TechCategory
		if err := h.db.Where("LOWER(key) = ?", existingItem.CategoryKey).First(&cat).Error; err == nil {
			existingItem.CategoryID = cat.ID
		}
	} else if input.CategoryID != 0 {
		existingItem.CategoryID = input.CategoryID
	}

	existingItem.Icon = input.Icon
	existingItem.IsFeatured = input.IsFeatured
	if input.SortOrder != 0 {
		existingItem.SortOrder = input.SortOrder
	}

	if err := h.db.Save(&existingItem).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"success": false, "error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"success": true, "message": "Keahlian teknologi berhasil diperbarui", "data": existingItem})
}

// DeleteTechItem (Destroy - Hapus keahlian teknologi)
func (h *TechHandler) DeleteTechItem(c *gin.Context) {
	id := c.Param("id")
	if err := h.db.Delete(&models.TechStack{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"success": false, "error": "Gagal menghapus keahlian teknologi"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"success": true, "message": "Keahlian teknologi berhasil dihapus"})
}

