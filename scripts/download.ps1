[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$baseUrl = "https://www.chicoxxx.com/"

$assets = @(
  "favicon.png",
  "assets/img/logo_cwhw_2.svg",
  "assets/img/logo_cwhw.svg",
  "assets/img/logo_chico.svg",
  "assets/img/logo_cwhw_white.svg",
  "assets/img/logo_chico_white.svg",
  "assets/img/bg/bg_grd_pc.jpg",
  "assets/img/bg/bg_grd_sp.jpg",
  "assets/img/bg/bg_check.png",
  "assets/img/bg/bg_deco.png",
  "assets/img/kv/img_kv_cwhw_1.jpg",
  "assets/img/kv/img_kv_chico_1.jpg",
  "assets/img/kv/btn_kv_cwhw_1.jpg",
  "assets/img/kv/btn_kv_chico_1.jpg",
  "assets/img/ttl/ttl_info.png",
  "assets/img/ttl/ttl_movie.png",
  "assets/img/ttl/ttl_live.png",
  "assets/img/ttl/ttl_disco.png",
  "assets/img/ttl/ttl_prof.png",
  "assets/img/ttl/ttl_media.png",
  "assets/img/sns_dl.png",
  "assets/img/sns_cd.png",
  "assets/img/sns_music.png",
  "assets/img/sns_toybox.png",
  "assets/img/sns_tw.png",
  "assets/img/sns_line.png",
  "assets/img/sns_ig.png",
  "assets/img/sns_fb.png",
  "assets/img/arrow_link.svg",
  "assets/img/arrow_pager.png",
  "assets/img/btn_play_arrow.png",
  "assets/img/btn_pagetop_txt.png",
  "assets/img/btn_pagetop_img.png",
  "assets/img/btn_pagetop_img2.png",
  "assets/img/arrow_back.png",
  "assets/img/icon_reset.png"
)

$wc = New-Object System.Net.WebClient
$wc.Headers.Add("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36")
$wc.Headers.Add("Referer", "https://www.chicoxxx.com/")

foreach ($item in $assets) {
    $targetFile = Join-Path "public" $item
    $targetDir = Split-Path $targetFile -Parent
    if (!(Test-Path $targetDir)) {
        New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
    }
    $url = $baseUrl + $item
    try {
        $wc.DownloadFile($url, $targetFile)
        $len = (Get-Item $targetFile).Length
        Write-Host "Success: $item ($len bytes)"
    } catch {
        Write-Host "Failed: $item - $_"
    }
}
