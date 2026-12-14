package models

import "time"

// Profile merepresentasikan data pengembang untuk Section Hero (TOP) dan Section ABOUT
type Profile struct {
	ID                 uint      `gorm:"primaryKey" json:"id"`
	Name               string    `gorm:"size:150;not null" json:"name"`
	Alias              string    `gorm:"size:100" json:"alias"`
	Headline           string    `gorm:"size:255" json:"headline"`
	Subheadline        string    `gorm:"type:text" json:"subheadline"`
	RoleCwhw           string    `gorm:"size:150" json:"role_cwhw"` // Persona Developer Pink/Navy
	RoleChico          string    `gorm:"size:150" json:"role_chico"` // Persona Designer Biru
	BioShort           string    `gorm:"type:text" json:"bio_short"`
	BioParagraph1      string    `gorm:"type:text" json:"bio_paragraph1"`
	BioParagraph2      string    `gorm:"type:text" json:"bio_paragraph2"`
	AvailabilityStatus string    `gorm:"size:255" json:"availability_status"`

	// 2 Card Statistik Section 2 (About Me Quick Stats)
	StatYearsVal       string    `gorm:"size:50;default:'3+'" json:"stat_years_val"`
	StatYearsLabel     string    `gorm:"size:100;default:'Years Experience'" json:"stat_years_label"`
	StatProjectsVal    string    `gorm:"size:50;default:'15+'" json:"stat_projects_val"`
	StatProjectsLabel  string    `gorm:"size:100;default:'Completed Projects'" json:"stat_projects_label"`

	// 6 Gambar Section TOP (Hero Key Visual, Buttons, & Topic Banners)
	HeroDevCard        string    `gorm:"size:255;default:'/assets/img/kv/img_kv_cwhw_1.jpg'" json:"hero_dev_card"`   // 1. Card Utama Mode Developer
	HeroChicoCard      string    `gorm:"size:255;default:'/assets/img/kv/img_kv_chico_1.jpg'" json:"hero_chico_card"` // 2. Card Utama Mode Designer (CHiCO)
	HeroDevBtn         string    `gorm:"size:255;default:'/assets/img/kv/btn_kv_cwhw_1.jpg'" json:"hero_dev_btn"`    // 3. Tombol Avatar Bulat Developer
	HeroChicoBtn       string    `gorm:"size:255;default:'/assets/img/kv/btn_kv_chico_1.jpg'" json:"hero_chico_btn"`  // 4. Tombol Avatar Bulat Designer (CHiCO)
	HeroBanner1        string    `gorm:"size:255;default:'/assets/img/project_lofi_dev.jpg'" json:"hero_banner_1"`   // 5. Topic Banner Slide 1 (Pojok Kanan Bawah)
	HeroBanner2        string    `gorm:"size:255;default:'/assets/img/project_daytime_dev.jpg'" json:"hero_banner_2"` // 6. Topic Banner Slide 2 (Pojok Kanan Bawah)

	DevAvatarUrl       string    `gorm:"size:255" json:"dev_avatar_url"`
	ChicoAvatarUrl     string    `gorm:"size:255" json:"chico_avatar_url"`
	ResumeUrl          string    `gorm:"size:255" json:"resume_url"`
	Location           string    `gorm:"size:150" json:"location"`
	Email              string    `gorm:"size:150" json:"email"`
	Whatsapp           string    `gorm:"size:100" json:"whatsapp"`
	Github             string    `gorm:"size:255" json:"github"`
	Linkedin           string    `gorm:"size:255" json:"linkedin"`
	Instagram          string    `gorm:"size:255" json:"instagram"`
	CreatedAt          time.Time `json:"created_at"`
	UpdatedAt          time.Time `json:"updated_at"`
}
