package handlers

import (
	"net/http"
	"time"

	"portfolio-api/internal/config"
	"portfolio-api/internal/models"
	"portfolio-api/internal/services"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

type AuthHandler struct {
	db      *gorm.DB
	cfg     *config.Config
	captcha *services.CaptchaService
}

func NewAuthHandler(db *gorm.DB, cfg *config.Config) *AuthHandler {
	return &AuthHandler{
		db:      db,
		cfg:     cfg,
		captcha: services.GetCaptchaService(),
	}
}

// GetCaptcha menyajikan ID captcha dan kode angka acak untuk login form
func (h *AuthHandler) GetCaptcha(c *gin.Context) {
	id, code, question, err := h.captcha.Generate()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"error":   "Gagal membuat captcha",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data": gin.H{
			"captcha_id": id,
			"code":       code,     // Kode angka acak 5-digit
			"question":   question, // Petunjuk
		},
	})
}

// Login memvalidasi captcha angka, username, dan password, lalu mengembalikan token JWT
func (h *AuthHandler) Login(c *gin.Context) {
	var req struct {
		Username    string `json:"username" binding:"required"`
		Password    string `json:"password" binding:"required"`
		CaptchaID   string `json:"captcha_id" binding:"required"`
		CaptchaCode string `json:"captcha_code" binding:"required"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"error":   "Harap lengkapi username, password, dan kode captcha angka.",
		})
		return
	}

	// 1. Verifikasi Captcha Angka Terlebih Dahulu
	if !h.captcha.Verify(req.CaptchaID, req.CaptchaCode) {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"error":   "Kode captcha salah atau sudah kadaluwarsa. Silakan refresh dan coba lagi.",
		})
		return
	}

	// 2. Verifikasi Username & Password di PostgreSQL
	var user models.User
	if err := h.db.Where("username = ?", req.Username).First(&user).Error; err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{
			"success": false,
			"error":   "Username atau password tidak cocok.",
		})
		return
	}

	if err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(req.Password)); err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{
			"success": false,
			"error":   "Username atau password tidak cocok.",
		})
		return
	}

	// 3. Generate JWT Token (Berlaku 24 Jam)
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"user_id":  user.ID,
		"username": user.Username,
		"exp":      time.Now().Add(24 * time.Hour).Unix(),
	})

	tokenString, err := token.SignedString([]byte(h.cfg.JWTSecret))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"error":   "Gagal membuat token autentikasi.",
		})
		return
	}

	// Set HttpOnly Cookie
	c.SetCookie("admin_token", tokenString, 86400, "/", "", false, true)

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Login berhasil! Selamat datang di CMS Admin.",
		"data": gin.H{
			"token": tokenString,
			"user": gin.H{
				"id":       user.ID,
				"username": user.Username,
			},
		},
	})
}

// Me mengembalikan informasi pengguna admin yang sedang login
func (h *AuthHandler) Me(c *gin.Context) {
	username, _ := c.Get("username")
	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data": gin.H{
			"username": username,
		},
	})
}
