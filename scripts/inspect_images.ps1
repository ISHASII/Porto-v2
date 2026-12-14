Add-Type -AssemblyName System.Drawing
$dir = "C:\Users\ilham\.gemini\antigravity-ide\brain\ebba9a13-1e75-45c0-96fd-006c1bb0f279"
Get-ChildItem -Path $dir -Filter "*.png" | ForEach-Object {
    $img = [System.Drawing.Image]::FromFile($_.FullName)
    Write-Host "$($_.Name): $($img.Width) x $($img.Height)"
    $img.Dispose()
}
