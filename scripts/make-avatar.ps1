Add-Type -AssemblyName System.Drawing

$src = Join-Path $PSScriptRoot '..\public\profile.png'
$dst = Join-Path $PSScriptRoot '..\public\profile-avatar.jpg'

$img = [System.Drawing.Image]::FromFile((Resolve-Path $src))

# Square crop around the face: 360x360 at (110,20)
$crop = New-Object System.Drawing.Rectangle 110, 20, 360, 360
$size = 320

$bmp = New-Object System.Drawing.Bitmap $size, $size
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.DrawImage($img, (New-Object System.Drawing.Rectangle 0, 0, $size, $size), $crop, [System.Drawing.GraphicsUnit]::Pixel)

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ps = New-Object System.Drawing.Imaging.EncoderParameters 1
$ps.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 86L

$bmp.Save($dst, $codec, $ps)

$g.Dispose()
$bmp.Dispose()
$img.Dispose()

Write-Output "saved $dst"
