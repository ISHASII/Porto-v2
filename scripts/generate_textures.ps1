Add-Type -AssemblyName System.Drawing

$bgDir = "public\assets\img\bg"
if (!(Test-Path $bgDir)) {
    New-Item -ItemType Directory -Path $bgDir -Force | Out-Null
}

# 1. Generate bg_check.png (30x30 grid pattern)
$size = 30
$bmpGrid = New-Object System.Drawing.Bitmap $size, $size
$gGrid = [System.Drawing.Graphics]::FromImage($bmpGrid)
$gGrid.Clear([System.Drawing.Color]::Transparent)
$penGrid = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(65, 200, 175, 178), 1)
$gGrid.DrawLine($penGrid, 0, $size - 1, $size - 1, $size - 1)
$gGrid.DrawLine($penGrid, $size - 1, 0, $size - 1, $size - 1)
$bmpGrid.Save((Join-Path $bgDir "bg_check.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$gGrid.Dispose()
$bmpGrid.Dispose()
Write-Host "Generated bg_check.png"

# 2. Generate bg_deco.png (40x40 dot matrix pattern)
$sizeDeco = 40
$bmpDeco = New-Object System.Drawing.Bitmap $sizeDeco, $sizeDeco
$gDeco = [System.Drawing.Graphics]::FromImage($bmpDeco)
$gDeco.Clear([System.Drawing.Color]::Transparent)
$brushDeco = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(70, 255, 255, 255))
$gDeco.FillEllipse($brushDeco, 19, 19, 3, 3)
$bmpDeco.Save((Join-Path $bgDir "bg_deco.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$gDeco.Dispose()
$bmpDeco.Dispose()
Write-Host "Generated bg_deco.png"

# 3. Generate bg_grd_pc.jpg (Pastel desktop backdrop gradient)
$w = 1920
$h = 1080
$bmpGrd = New-Object System.Drawing.Bitmap $w, $h
$gGrd = [System.Drawing.Graphics]::FromImage($bmpGrd)
$rectGrd = New-Object System.Drawing.Rectangle(0, 0, $w, $h)

# 45-degree angle linear gradient brush
$c1 = [System.Drawing.Color]::FromArgb(255, 254, 235, 241) # Light rose pink
$c2 = [System.Drawing.Color]::FromArgb(255, 215, 232, 252) # Soft powder blue
$brushGrd = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rectGrd, $c1, $c2, 45)
$gGrd.FillRectangle($brushGrd, $rectGrd)
$bmpGrd.Save((Join-Path $bgDir "bg_grd_pc.jpg"), [System.Drawing.Imaging.ImageFormat]::Jpeg)
$gGrd.Dispose()
$bmpGrd.Dispose()
Write-Host "Generated bg_grd_pc.jpg"

# 4. Generate bg_grd_sp.jpg (Pastel mobile backdrop gradient)
$wSp = 750
$hSp = 1334
$bmpGrdSp = New-Object System.Drawing.Bitmap $wSp, $hSp
$gGrdSp = [System.Drawing.Graphics]::FromImage($bmpGrdSp)
$rectGrdSp = New-Object System.Drawing.Rectangle(0, 0, $wSp, $hSp)
$brushGrdSp = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rectGrdSp, $c1, $c2, 90)
$gGrdSp.FillRectangle($brushGrdSp, $rectGrdSp)
$bmpGrdSp.Save((Join-Path $bgDir "bg_grd_sp.jpg"), [System.Drawing.Imaging.ImageFormat]::Jpeg)
$gGrdSp.Dispose()
$bmpGrdSp.Dispose()
Write-Host "Generated bg_grd_sp.jpg"
