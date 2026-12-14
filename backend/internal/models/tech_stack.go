package models

import "time"

// TechCategory merepresentasikan kelompok tab filter di Section TECH STACK
type TechCategory struct {
	ID        uint        `gorm:"primaryKey" json:"id"`
	Key       string      `gorm:"size:50;uniqueIndex;not null" json:"key"`
	Name      string      `gorm:"size:100;not null" json:"name"`
	NameJp    string      `gorm:"size:100" json:"name_jp"`
	SortOrder int         `gorm:"default:0" json:"sort_order"`
	Items     []TechStack `gorm:"foreignKey:CategoryID" json:"items,omitempty"`
	CreatedAt time.Time   `json:"created_at"`
	UpdatedAt time.Time   `json:"updated_at"`
}

// TechStack merepresentasikan item kartu teknologi/keahlian
type TechStack struct {
	ID          uint      `gorm:"primaryKey" json:"id"`
	CategoryID  uint      `gorm:"index;not null" json:"category_id"`
	CategoryKey string    `gorm:"size:50" json:"category_key"`
	Name        string    `gorm:"size:150;not null" json:"name"`
	Level       string    `gorm:"size:100" json:"level"`
	Description string    `gorm:"type:text" json:"description"`
	Icon        string    `gorm:"size:255" json:"icon"`
	IsFeatured  bool      `gorm:"default:false" json:"is_featured"`
	SortOrder   int       `gorm:"default:0" json:"sort_order"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}
