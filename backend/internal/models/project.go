package models

import "time"

// Project merepresentasikan karya/showcase proyek di Section PROJECTS
type Project struct {
	ID          uint      `gorm:"primaryKey" json:"id"`
	Slug        string    `gorm:"size:100;uniqueIndex;not null" json:"slug"`
	Title       string    `gorm:"size:255;not null" json:"title"`
	Category    string    `gorm:"size:150" json:"category"`
	Tagline     string    `gorm:"size:255" json:"tagline"`
	Summary     string    `gorm:"type:text" json:"summary"`
	Thumbnail   string    `gorm:"size:255" json:"thumbnail"`
	DemoUrl     string    `gorm:"size:255" json:"demo_url"`
	RepoUrl     string    `gorm:"size:255" json:"repo_url"`
	YoutubeId   string    `gorm:"size:100" json:"youtube_id"` // Opsional modal video preview
	Tags        string    `gorm:"type:text" json:"tags"`       // JSON serialized string array
	SortOrder   int       `gorm:"default:0" json:"sort_order"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

