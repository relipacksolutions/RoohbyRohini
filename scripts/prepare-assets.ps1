Add-Type -AssemblyName System.Drawing

$baseDir = "C:\Users\pushp\Documents\newrRooh"
$assetsDir = Join-Path $baseDir "assets"
$imagesDir = Join-Path $assetsDir "images"
$productsDir = Join-Path $assetsDir "products"
$cropsDir = Join-Path $productsDir "crops"

@($assetsDir, $imagesDir, $productsDir, $cropsDir) | ForEach-Object {
    if (-not (Test-Path $_)) { New-Item -ItemType Directory -Path $_ -Force | Out-Null }
}

# 1. Process Logo and Favicon
$logoSrc = Join-Path $baseDir "images\WhatsApp Image 2026-11-16 at 16.35.03.jpeg"
Copy-Item $logoSrc (Join-Path $imagesDir "rooh-logo.jpg") -Force
Copy-Item $logoSrc (Join-Path $baseDir "favicon.png") -Force

# Generate clean icons
$srcImg = [System.Drawing.Image]::FromFile($logoSrc)
$iconSizes = @(32, 64, 180, 192, 512)
foreach ($size in $iconSizes) {
    $bmp = New-Object System.Drawing.Bitmap $size, $size
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.DrawImage($srcImg, 0, 0, $size, $size)
    $fileName = if ($size -eq 32) { "favicon-32x32.png" } elseif ($size -eq 180) { "apple-touch-icon.png" } else { "icon-$size.png" }
    $bmp.Save((Join-Path $imagesDir $fileName), [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}
$srcImg.Dispose()

# 2. Helper to Crop Images for Detail Sliders
function Generate-Detail-Crops {
    param(
        [string]$sourcePath,
        [string]$prefix
    )
    $src = [System.Drawing.Image]::FromFile($sourcePath)
    $sw = $src.Width
    $sh = $src.Height

    # Crop 1: Upper / Bodice / Neckline detail
    $w1 = [int]($sw * 0.6)
    $h1 = [int]($sh * 0.35)
    $x1 = [int]($sw * 0.2)
    $y1 = [int]($sh * 0.18)
    $bmp1 = New-Object System.Drawing.Bitmap $w1, $h1
    $g1 = [System.Drawing.Graphics]::FromImage($bmp1)
    $g1.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g1.DrawImage($src, (New-Object System.Drawing.Rectangle 0, 0, $w1, $h1), (New-Object System.Drawing.Rectangle $x1, $y1, $w1, $h1), [System.Drawing.GraphicsUnit]::Pixel)
    $crop1Path = Join-Path $cropsDir "$($prefix)-neckline.jpg"
    $bmp1.Save($crop1Path, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $g1.Dispose()
    $bmp1.Dispose()

    # Crop 2: Lower / Border / Dupatta Weave detail
    $w2 = [int]($sw * 0.7)
    $h2 = [int]($sh * 0.38)
    $x2 = [int]($sw * 0.15)
    $y2 = [int]($sh * 0.55)
    $bmp2 = New-Object System.Drawing.Bitmap $w2, $h2
    $g2 = [System.Drawing.Graphics]::FromImage($bmp2)
    $g2.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g2.DrawImage($src, (New-Object System.Drawing.Rectangle 0, 0, $w2, $h2), (New-Object System.Drawing.Rectangle $x2, $y2, $w2, $h2), [System.Drawing.GraphicsUnit]::Pixel)
    $crop2Path = Join-Path $cropsDir "$($prefix)-border.jpg"
    $bmp2.Save($crop2Path, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $g2.Dispose()
    $bmp2.Dispose()

    $src.Dispose()
}

# 3. Product image mappings
$mappings = @(
    @{ src = "b.jpeg"; name = "rooh-khaddi-teal.jpg"; prefix = "khaddi-teal" },
    @{ src = "13.jpeg"; name = "rooh-chanderi-rust.jpg"; prefix = "chanderi-rust" },
    @{ src = "14.jpeg"; name = "rooh-tissue-mauve.jpg"; prefix = "tissue-mauve" },
    @{ src = "6.jpeg"; name = "rooh-brocade-wine.jpg"; prefix = "brocade-wine" },
    @{ src = "WhatsApp Image 2026-10-23 at 14.26.49.jpeg"; name = "rooh-chanderi-blue.jpg"; prefix = "chanderi-blue" },
    @{ src = "WhatsApp Image 2026-11-16 at 12.03.36.jpeg"; name = "rooh-maheshwari-magenta-orange-1.jpg"; prefix = "maheshwari-magenta-1" },
    @{ src = "WhatsApp Image 2026-11-16 at 36.jpeg"; name = "rooh-maheshwari-magenta-orange-2.jpg"; prefix = "maheshwari-magenta-2" },
    @{ src = "WhatsApp Image 2026-11-20 at 15.14.19.jpeg"; name = "rooh-maheshwari-fuchsia.jpg"; prefix = "maheshwari-fuchsia" },
    @{ src = "WhatsApp Image 2026-11-16 at 17.44.37.jpeg"; name = "rooh-linen-jamdani-purple.jpg"; prefix = "linen-purple" },
    @{ src = "WhatsApp Image 2026-11-16 at 19.44.54.jpeg"; name = "rooh-linen-jamdani-maroon.jpg"; prefix = "linen-maroon" },
    @{ src = "5.jpeg"; name = "rooh-jamdani-maheshwari-sky-1.jpg"; prefix = "jamdani-sky-1" },
    @{ src = "10.jpeg"; name = "rooh-jamdani-maheshwari-sky-2.jpg"; prefix = "jamdani-sky-2" },
    @{ src = "3.jpeg"; name = "rooh-tissue-silk-iceblue.jpg"; prefix = "tissue-iceblue" },
    @{ src = "4.jpeg"; name = "rooh-maheshwari-cocoa.jpg"; prefix = "maheshwari-cocoa" },
    @{ src = "7.jpeg"; name = "rooh-maheshwari-rust-azure.jpg"; prefix = "maheshwari-rust-azure" },
    @{ src = "WhatsApp Image 2026-11-16 at 12.03.33.jpeg"; name = "rooh-artsilk-lilac.jpg"; prefix = "artsilk-lilac" },
    @{ src = "8.jpeg"; name = "rooh-mulcotton-teal.jpg"; prefix = "mulcotton-teal" },
    @{ src = "WhatsApp Image 2026-10-23 at 14.29.47.jpeg9.jpeg"; name = "rooh-mulcotton-ochre.jpg"; prefix = "mulcotton-ochre" },
    @{ src = "9.jpeg"; name = "rooh-muslin-gold.jpg"; prefix = "muslin-gold" },
    @{ src = "2.jpeg"; name = "rooh-artsilk-emerald-red.jpg"; prefix = "artsilk-emerald" },
    @{ src = "12.jpeg"; name = "rooh-cotton-beige-brown.jpg"; prefix = "cotton-designer" },
    @{ src = "15.jpeg"; name = "rooh-cotton-royal-purple.jpg"; prefix = "cotton-purple" },
    @{ src = "11.jpeg"; name = "rooh-maheshwari-indigo.jpg"; prefix = "maheshwari-indigo" }
)

foreach ($item in $mappings) {
    $srcPath = Join-Path $baseDir "images\$($item.src)"
    $destPath = Join-Path $productsDir $item.name
    if (Test-Path $srcPath) {
        Copy-Item $srcPath $destPath -Force
        Generate-Detail-Crops $srcPath $item.prefix
    } else {
        Write-Warning "Source file not found: $srcPath"
    }
}

Write-Host "Asset processing completed successfully!"
