package handlers

import (
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

type UploadHandler struct{}

func NewUploadHandler() *UploadHandler {
	return &UploadHandler{}
}

// UploadImage menerima file multipart/form-data dan menyimpannya di folder backend/uploads/
func (h *UploadHandler) UploadImage(c *gin.Context) {
	file, err := c.FormFile("file")
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"error":   "File tidak ditemukan dalam request (pastikan key form bernilai 'file')",
		})
		return
	}

	// Batasi ukuran maksimal 10MB
	if file.Size > 10*1024*1024 {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"error":   "Ukuran gambar maksimal adalah 10MB",
		})
		return
	}

	// Validasi ekstensi
	ext := strings.ToLower(filepath.Ext(file.Filename))
	validExtensions := map[string]bool{
		".jpg":  true,
		".jpeg": true,
		".png":  true,
		".webp": true,
		".gif":  true,
		".svg":  true,
	}

	if !validExtensions[ext] {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"error":   "Format file tidak didukung. Harap upload gambar berformat .jpg, .jpeg, .png, .webp, atau .svg",
		})
		return
	}

	// Buat folder uploads jika belum ada
	uploadDir := "./uploads"
	if err := os.MkdirAll(uploadDir, 0755); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"error":   "Gagal membuat direktori upload di server",
		})
		return
	}

	// Buat nama file unik berdasar timestamp
	uniqueFileName := fmt.Sprintf("%d%s", time.Now().UnixNano(), ext)
	dst := filepath.Join(uploadDir, uniqueFileName)

	if err := c.SaveUploadedFile(file, dst); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"error":   "Gagal menyimpan file di server: " + err.Error(),
		})
		return
	}

	// Bentuk full URL untuk frontend (dinamis berdasar host aktif)
	baseURL := fmt.Sprintf("http://%s", c.Request.Host)
	fileURL := fmt.Sprintf("%s/uploads/%s", baseURL, uniqueFileName)

	c.JSON(http.StatusOK, gin.H{
		"success":   true,
		"message":   "Gambar berhasil diunggah!",
		"file_name": uniqueFileName,
		"file_url":  fileURL,
	})
}

