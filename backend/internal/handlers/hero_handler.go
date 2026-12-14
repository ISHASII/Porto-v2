package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
	"portfolio-api/internal/models"
)

// HeroHandler khusus mengelola 6 Gambar Visual Utama Section 1: TOP / HERO
// 1. HeroDevCard   (Card Karakter Utama Developer - CWHW)
// 2. HeroChicoCard (Card Karakter Utama Designer - CHiCO)
// 3. HeroDevBtn    (Tombol Avatar Bulat Developer)
// 4. HeroChicoBtn  (Tombol Avatar Bulat Designer)
// 5. HeroBanner1   (Topic Banner Slide 1 - Pojok Kanan Bawah)
// 6. HeroBanner2   (Topic Banner Slide 2 - Pojok Kanan Bawah)
type HeroHandler struct {
	db *gorm.DB
}

func NewHeroHandler(db *gorm.DB) *HeroHandler {
	return &HeroHandler{db: db}
}

// GetHero (Index - Ambil 6 visual gambar Hero)
func (h *HeroHandler) GetHero(c *gin.Context) {
	var profile models.Profile
	if err := h.db.First(&profile).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"success": false,
			"error":   "Data Hero belum tersedia",
		})
		return
	}

	// Fallback jika belum tersetting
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

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data": gin.H{
			"id":              profile.ID,
			"hero_dev_card":   profile.HeroDevCard,
			"hero_chico_card": profile.HeroChicoCard,
			"hero_dev_btn":    profile.HeroDevBtn,
			"hero_chico_btn":  profile.HeroChicoBtn,
			"hero_banner_1":   profile.HeroBanner1,
			"hero_banner_2":   profile.HeroBanner2,
		},
	})
}

// UpdateHeroImagesRequest merepresentasikan 6 gambar visual hero
type UpdateHeroImagesRequest struct {
	HeroDevCard   string `json:"hero_dev_card"`
	HeroChicoCard string `json:"hero_chico_card"`
	HeroDevBtn    string `json:"hero_dev_btn"`
	HeroChicoBtn  string `json:"hero_chico_btn"`
	HeroBanner1   string `json:"hero_banner_1"`
	HeroBanner2   string `json:"hero_banner_2"`
}

// UpdateHero (Update - Simpan perubahan 6 gambar Hero)
func (h *HeroHandler) UpdateHero(c *gin.Context) {
	var req UpdateHeroImagesRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"error":   "Request tidak valid: " + err.Error(),
		})
		return
	}

	var profile models.Profile
	if err := h.db.First(&profile).Error; err != nil {
		profile = models.Profile{
			Name:          "ILHAM SAPUTRA",
			HeroDevCard:   req.HeroDevCard,
			HeroChicoCard: req.HeroChicoCard,
			HeroDevBtn:    req.HeroDevBtn,
			HeroChicoBtn:  req.HeroChicoBtn,
			HeroBanner1:   req.HeroBanner1,
			HeroBanner2:   req.HeroBanner2,
		}
		if err := h.db.Create(&profile).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"success": false, "error": "Gagal membuat data Hero"})
			return
		}
	} else {
		if req.HeroDevCard != "" {
			profile.HeroDevCard = req.HeroDevCard
			profile.DevAvatarUrl = req.HeroDevCard
			// Tombol avatar switcher bulat otomatis mengikuti gambar Card Utama Developer
			if req.HeroDevBtn != "" {
				profile.HeroDevBtn = req.HeroDevBtn
			} else {
				profile.HeroDevBtn = req.HeroDevCard
			}
		}
		if req.HeroChicoCard != "" {
			profile.HeroChicoCard = req.HeroChicoCard
			profile.ChicoAvatarUrl = req.HeroChicoCard
			// Tombol avatar switcher bulat otomatis mengikuti gambar Card Utama Designer
			if req.HeroChicoBtn != "" {
				profile.HeroChicoBtn = req.HeroChicoBtn
			} else {
				profile.HeroChicoBtn = req.HeroChicoCard
			}
		}
		if req.HeroBanner1 != "" {
			profile.HeroBanner1 = req.HeroBanner1
		}
		if req.HeroBanner2 != "" {
			profile.HeroBanner2 = req.HeroBanner2
		}

		if err := h.db.Save(&profile).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"success": false, "error": "Gagal menyimpan perubahan gambar Hero"})
			return
		}
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "6 Gambar Visual Section 1 berhasil diperbarui!",
		"data": gin.H{
			"hero_dev_card":   profile.HeroDevCard,
			"hero_chico_card": profile.HeroChicoCard,
			"hero_dev_btn":    profile.HeroDevBtn,
			"hero_chico_btn":  profile.HeroChicoBtn,
			"hero_banner_1":   profile.HeroBanner1,
			"hero_banner_2":   profile.HeroBanner2,
		},
	})
}
