Add-Type -AssemblyName System.Drawing

$brainDir = "C:\Users\ilham\.gemini\antigravity-ide\brain\ebba9a13-1e75-45c0-96fd-006c1bb0f279"

function Crop-Image($sourcePath, $x, $y, $w, $h, $destPath) {
    $src = [System.Drawing.Bitmap]::FromFile($sourcePath)
    $rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
    $cropped = $src.Clone($rect, $src.PixelFormat)
    $destDir = Split-Path $destPath -Parent
    if (!(Test-Path $destDir)) {
        New-Item -ItemType Directory -Path $destDir -Force | Out-Null
    }
    $cropped.Save($destPath)
    $cropped.Dispose()
    $src.Dispose()
    Write-Host "Cropped to $destPath ($w x $h)"
}

# Crop CWHW Anime Hero KV
# In chico_solo_mode_1789371298769.png, the center card is approximately x: 480, y: 0, w: 960, h: 900
Crop-Image (Join-Path $brainDir "chico_solo_mode_1789371298769.png") 480 0 960 900 "public\assets\img\kv\img_kv_cwhw_1.jpg"

# Crop CHiCO Solo Hero KV
Crop-Image (Join-Path $brainDir "chico_solo_kv_1789371257771.png") 480 0 960 900 "public\assets\img\kv\img_kv_chico_1.jpg"

# Crop Avatars
Crop-Image (Join-Path $brainDir "chico_solo_mode_1789371298769.png") 388 798 70 70 "public\assets\img\kv\btn_kv_cwhw_1.jpg"
Crop-Image (Join-Path $brainDir "chico_solo_mode_1789371298769.png") 388 876 70 70 "public\assets\img\kv\btn_kv_chico_1.jpg"

# Crop Page Top Mascot
Crop-Image (Join-Path $brainDir "discography_profile_section_1789371669223.png") 1720 570 140 180 "public\assets\img\btn_pagetop_img.png"

# Crop Topic Banner
Crop-Image (Join-Path $brainDir "chico_solo_mode_1789371298769.png") 1478 780 412 144 "public\assets\img\banner_tour.jpg"
