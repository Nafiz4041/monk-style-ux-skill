# Builds the downloadable bundles in dist/:
#   monk-style-ux.zip          - upload to Claude.ai / Claude Desktop (Settings > Capabilities > Skills)
#   monk-style-ux-full.md      - the skill + all theory/reference files in one Markdown file (any AI tool)
#   monk-style-ux-library.md   - the reference library (business-type and style files) in one file
#   awwwards-winners.csv, studio-samples.csv - the raw classified data
#   Choose.html, Kuasha.html, Lumen.html, Ghuriwala.html, Threepot.html, creators-desk.html - the tested demos (open in a browser, work offline)
# Usage (from the repo root):  powershell -ExecutionPolicy Bypass -File scripts\build.ps1

$ErrorActionPreference = 'Stop'
$root  = Split-Path -Parent $PSScriptRoot
$skill = Join-Path $root 'skills\monk-style-ux'
$refs  = Join-Path $skill 'references'
$lib   = Join-Path $refs 'library'
$dist  = Join-Path $root 'dist'
New-Item -ItemType Directory -Force $dist | Out-Null
Get-ChildItem $dist -File | Remove-Item

# 1. Claude skill zip: the folder itself must be at the top of the archive.
$zip = Join-Path $dist 'monk-style-ux.zip'
# Built entry by entry so paths use forward slashes (Compress-Archive on Windows PowerShell 5.1
# writes backslashes, which other systems read as part of the file name).
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
$archive = [IO.Compression.ZipFile]::Open($zip, 'Create')
try {
  Get-ChildItem $skill -Recurse -File | Where-Object { $_.FullName -notmatch '\\(node_modules|\.git)\\|package-lock\.json$|Lumen\.html$|Kuasha\.html$|Choose\.html$' } | ForEach-Object {
    $rel = 'monk-style-ux/' + $_.FullName.Substring($skill.Length + 1).Replace('\', '/')
    [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $_.FullName, $rel) | Out-Null
  }
} finally { $archive.Dispose() }

$utf8 = New-Object System.Text.UTF8Encoding($false)
function Read-Text($p) { [IO.File]::ReadAllText($p, $utf8) }

# 2. Single-file core: SKILL.md (without front matter) + every reference file (not the library).
$body = (Read-Text (Join-Path $skill 'SKILL.md')) -replace '(?s)^---.*?---\s*', ''
$parts = @($body)
$order = 'site-types','client-eye','scenario-to-site','business-types','brand-fidelity','revision','concept-engine','direction','style-directions',
         'atlas-2026','layout-archetypes','motion-library','interactive-3d-motion','scene-craft','living-pictures','live-story-craft','spatial','starter',
         'implementation','build-examples','ux-foundations','ui-craft','page-blueprints','verification',
         'evaluations','agency-studies','design-monks-style','portfolio-catalog','ux-audit','case-study',
         'fieldwork-2026','sources'
foreach ($f in $order) {
  $parts += "`n`n---`n`n<!-- references/$f.md -->`n`n" + (Read-Text (Join-Path $refs "$f.md"))
}
# Fail loudly if a reference file exists that is not in the order list.
$missing = Get-ChildItem $refs -Filter *.md | Where-Object { $order -notcontains $_.BaseName }
if ($missing) { throw "Add to build order: $($missing.Name -join ', ')" }
[IO.File]::WriteAllText((Join-Path $dist 'monk-style-ux-full.md'), ($parts -join ''), $utf8)

# 3. Library in one file: index, business-type files, then style files.
$libParts = @((Read-Text (Join-Path $lib 'index.md')))
Get-ChildItem $lib -Filter *.md | Where-Object { $_.Name -ne 'index.md' } | Sort-Object Name | ForEach-Object {
  $libParts += "`n`n---`n`n<!-- library/$($_.Name) -->`n`n" + (Read-Text $_.FullName)
}
Get-ChildItem (Join-Path $lib 'styles') -Filter *.md | Sort-Object Name | ForEach-Object {
  $libParts += "`n`n---`n`n<!-- library/styles/$($_.Name) -->`n`n" + (Read-Text $_.FullName)
}
[IO.File]::WriteAllText((Join-Path $dist 'monk-style-ux-library.md'), ($libParts -join ''), $utf8)

# 4. Raw data.
Copy-Item (Join-Path $lib 'data\*.csv') $dist

# 5. Demos.
Copy-Item (Join-Path $skill 'assets\story-parts\index.html') (Join-Path $root 'demo\Threepot.html')
Copy-Item (Join-Path $root 'demo\*.html') $dist

Get-ChildItem $dist | Select-Object Name, Length
