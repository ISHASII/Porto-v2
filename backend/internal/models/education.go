package models

import "time"

// Education merepresentasikan riwayat pendidikan formal di Section EDUCATION
type Education struct {
	ID            uint      `gorm:"primaryKey" json:"id"`
	Institution   string    `gorm:"size:200" json:"institution"`
	Degree        string    `gorm:"size:255" json:"degree"`
	Period        string    `gorm:"size:100;not null" json:"period"`
	Status        string    `gorm:"size:150" json:"status"`
	GPA           string    `gorm:"size:100" json:"gpa"`
	Focus         string    `gorm:"type:text" json:"focus"`         // Fokus Keilmuan
	Thesis        string    `gorm:"type:text" json:"thesis"`        // Karya Akhir / Skripsi
	Organization  string    `gorm:"type:text" json:"organization"`  // Organisasi & Proyek
	Certification string    `gorm:"type:text" json:"certification"` // Sertifikasi Terkait
	SortOrder     int       `gorm:"default:0" json:"sort_order"`
	CreatedAt     time.Time `json:"created_at"`
	UpdatedAt     time.Time `json:"updated_at"`
}

