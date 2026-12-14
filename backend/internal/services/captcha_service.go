package services

import (
	"crypto/rand"
	"fmt"
	"math/big"
	"sync"
	"time"
)

type CaptchaItem struct {
	Code      string
	ExpiresAt time.Time
}

type CaptchaService struct {
	mu    sync.RWMutex
	store map[string]CaptchaItem
}

var (
	captchaInstance *CaptchaService
	once            sync.Once
)

// GetCaptchaService mengembalikan singleton instance CaptchaService
func GetCaptchaService() *CaptchaService {
	once.Do(func() {
		captchaInstance = &CaptchaService{
			store: make(map[string]CaptchaItem),
		}
		// Routine pembersih captcha kadaluwarsa setiap 5 menit
		go captchaInstance.cleanupRoutine()
	})
	return captchaInstance
}

// Generate menghasilkan ID dan kode angka acak 5 digit
func (s *CaptchaService) Generate() (id string, code string, question string, err error) {
	// Generate random 5-digit number (10000 - 99999)
	n, err := rand.Int(rand.Reader, big.NewInt(90000))
	if err != nil {
		return "", "", "", err
	}
	codeInt := n.Int64() + 10000
	code = fmt.Sprintf("%05d", codeInt)

	// Generate UUID-like ID
	idBytes := make([]byte, 16)
	if _, err := rand.Read(idBytes); err != nil {
		return "", "", "", err
	}
	id = fmt.Sprintf("%x-%x-%x-%x-%x", idBytes[0:4], idBytes[4:6], idBytes[6:8], idBytes[8:10], idBytes[10:])

	s.mu.Lock()
	s.store[id] = CaptchaItem{
		Code:      code,
		ExpiresAt: time.Now().Add(5 * time.Minute),
	}
	s.mu.Unlock()

	question = fmt.Sprintf("Masukkan 5 angka: %s", code)
	return id, code, question, nil
}

// Verify memeriksa apakah kode yang dimasukkan sesuai dan menghapus tiket (one-time use)
func (s *CaptchaService) Verify(id, code string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()

	item, exists := s.store[id]
	if !exists {
		return false
	}

	// Hapus setelah dicek (one-time use protection)
	delete(s.store, id)

	if time.Now().After(item.ExpiresAt) {
		return false
	}

	return item.Code == code
}

func (s *CaptchaService) cleanupRoutine() {
	ticker := time.NewTicker(5 * time.Minute)
	for range ticker.C {
		s.mu.Lock()
		now := time.Now()
		for k, v := range s.store {
			if now.After(v.ExpiresAt) {
				delete(s.store, k)
			}
		}
		s.mu.Unlock()
	}
}
