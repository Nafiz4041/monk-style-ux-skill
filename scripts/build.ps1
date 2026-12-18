# Builds the downloadable bundles in dist/:
#   monk-style-ux.zip     - upload to Claude.ai / Claude Desktop (Settings > Capabilities > Skills)
#   monk-style-ux-full.md - everything in one Markdown file, for any other AI tool
# Usage (from the repo root):  powershell -ExecutionPolicy Bypass -File scripts\build.ps1

$ErrorActionPreference = 'Stop'
$root  = Split-Path -Parent $PSScriptRoot
$skill = Join-Path $root 'skills\monk-style-ux'
$dist  = Join-Path $root 'dist'
New-Item -ItemType Directory -Force $dist | Out-Null

# 1. Claude skill zip: the folder itself must be at the top of the archive.
$zip = Join-Path $dist 'monk-style-ux.zip'
if (Test-Path $zip) { Remove-Item $zip }
# Built entry by entry so paths use forward slashes (Compress-Archive on Windows PowerShell 5.1
# writes backslashes, which other systems read as part of the file name).
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
$archive = [IO.Compression.ZipFile]::Open($zip, 'Create')
try {
  Get-ChildItem $skill -Recurse -File | ForEach-Object {
    $rel = 'monk-style-ux/' + $_.FullName.Substring($skill.Length + 1).Replace('\', '/')
    [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $_.FullName, $rel) | Out-Null
  }
} finally { $archive.Dispose() }

# 2. Single-file version: SKILL.md (without front matter) + every reference file.
$utf8 = New-Object System.Text.UTF8Encoding($false)
$body = [IO.File]::ReadAllText((Join-Path $skill 'SKILL.md'), $utf8)
$body = $body -replace '(?s)^---.*?---\s*', ''
$parts = @($body)
foreach ($f in 'style-directions','interactive-3d-motion','industry-playbook','layout-archetypes','page-blueprints','agency-studies','design-monks-style','portfolio-catalog','ux-audit','case-study','sources') {
  $text = [IO.File]::ReadAllText((Join-Path $skill "references\$f.md"), $utf8)
  $parts += "`n`n---`n`n<!-- references/$f.md -->`n`n$text"
}
[IO.File]::WriteAllText((Join-Path $dist 'monk-style-ux-full.md'), ($parts -join ''), $utf8)

Get-ChildItem $dist | Select-Object Name, Length
