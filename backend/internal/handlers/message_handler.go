package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
	"portfolio-api/internal/models"
)

// MessageHandler mengelola pesan masuk (Inbox) di Section 7: CONTACT
type MessageHandler struct {
	db *gorm.DB
}

func NewMessageHandler(db *gorm.DB) *MessageHandler {
	return &MessageHandler{db: db}
}

// GetMessages (Index - Ambil seluruh pesan masuk)
func (h *MessageHandler) GetMessages(c *gin.Context) {
	var messages []models.ContactMessage
	h.db.Order("id desc").Find(&messages)
	c.JSON(http.StatusOK, gin.H{"success": true, "data": messages})
}

// MarkMessageRead (Update - Tandai pesan telah dibaca)
func (h *MessageHandler) MarkMessageRead(c *gin.Context) {
	id := c.Param("id")
	var msg models.ContactMessage
	if err := h.db.First(&msg, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"success": false, "error": "Pesan tidak ditemukan"})
		return
	}

	msg.IsRead = true
	h.db.Save(&msg)
	c.JSON(http.StatusOK, gin.H{"success": true, "message": "Pesan ditandai telah dibaca"})
}

// DeleteMessage (Destroy - Hapus pesan dari inbox)
func (h *MessageHandler) DeleteMessage(c *gin.Context) {
	id := c.Param("id")
	if err := h.db.Delete(&models.ContactMessage{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"success": false, "error": "Gagal menghapus pesan"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"success": true, "message": "Pesan berhasil dihapus"})
}

