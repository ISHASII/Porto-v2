package models

import "time"

// Experience merepresentasikan riwayat pengalaman kerja di Section EXPERIENCE
type Experience struct {
	ID               uint      `gorm:"primaryKey" json:"id"`
	Company          string    `gorm:"size:200;not null" json:"company"`
	Role             string    `gorm:"size:200;not null" json:"role"`
	Period           string    `gorm:"size:100;not null" json:"period"`
	Type             string    `gorm:"size:100" json:"type"` // 'Full-time / Hybrid', 'Internship'
	Location         string    `gorm:"size:150" json:"location"`
	Summary          string    `gorm:"type:text" json:"summary"`
	Responsibilities string    `gorm:"type:text" json:"responsibilities"` // JSON serialized string array
	Technologies     string    `gorm:"type:text" json:"technologies"`     // JSON serialized string array
	SortOrder        int       `gorm:"default:0" json:"sort_order"`
	CreatedAt        time.Time `json:"created_at"`
	UpdatedAt        time.Time `json:"updated_at"`
}

