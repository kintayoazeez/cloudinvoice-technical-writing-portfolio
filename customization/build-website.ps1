
$ErrorActionPreference = "Stop"

# CloudInvoice documentation publishing workflow

$projectRoot = Split-Path -Parent $PSScriptRoot
$customization = $PSScriptRoot

$output = Join-Path $projectRoot "out\styled-html5"
$temp = Join-Path $projectRoot "temp\styled-html5"
$map = Join-Path $projectRoot "cloudinvoice-help.ditamap"

$ditaHome = Join-Path $env:USERPROFILE "dita-ot-4.4.1"
$dita = Join-Path $ditaHome "bin\dita.bat"

if (-not (Test-Path $dita)) {
    throw "DITA-OT installation not found: $dita"
}

if (-not (Test-Path $map)) {
    throw "DITA map not found: $map"
}

# Remove only the previous styled build output.

if (Test-Path $output) {
    Remove-Item $output -Recurse -Force
}

if (Test-Path $temp) {
    Remove-Item $temp -Recurse -Force
}

Write-Host "Generating DITA HTML5 documentation..." -ForegroundColor Cyan

& $dita `
    "--input=$map" `
    "--format=html5" `
    "--output=$output" `
    "--temp=$temp"

if ($LASTEXITCODE -ne 0) {
    throw "DITA-OT build failed."
}

# Copy the reusable design assets.

$assets = Join-Path $output "assets"

New-Item -ItemType Directory -Path $assets -Force | Out-Null

Copy-Item `
    (Join-Path $customization "cloudinvoice.css") `
    $assets

Copy-Item `
    (Join-Path $customization "cloudinvoice.js") `
    $assets

# Integrate the assets into generated HTML pages.

$utf8 = New-Object System.Text.UTF8Encoding($false)

Get-ChildItem $output -Filter "*.html" -Recurse |
    ForEach-Object {

        $relative = $_.FullName.Substring(
            $output.Length + 1
        )

        $depth = ($relative -split '[\\/]').Count - 1
        $prefix = "../" * $depth

        $html = [System.IO.File]::ReadAllText($_.FullName)

        if ($html -notmatch "</head>") {
            throw "Missing head element: $relative"
        }

        $injection = @"
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="${prefix}assets/cloudinvoice.css">
<script src="${prefix}assets/cloudinvoice.js" defer></script>
"@

        $html = $html.Replace(
            "</head>",
            "$injection`r`n</head>"
        )

        [System.IO.File]::WriteAllText(
            $_.FullName,
            $html,
            $utf8
        )

        Write-Host "Customized: $relative"
    }

# Preserve standalone DITA-OT licensing information.

$docs = Join-Path $projectRoot "docs"

foreach ($file in @(
    "LICENSE.txt",
    "NOTICES.txt",
    "THIRD-PARTY-NOTICES.txt"
)) {
    $source = Join-Path $docs $file

    if (-not (Test-Path $source)) {
        throw "Required notice file missing: $file"
    }

    Copy-Item $source $output
}

New-Item `
    -ItemType File `
    -Path (Join-Path $output ".nojekyll") `
    -Force | Out-Null

Write-Host ""
Write-Host "Styled website build successful." -ForegroundColor Green
Write-Host "Output: $output"

Start-Process (Join-Path $output "index.html")
