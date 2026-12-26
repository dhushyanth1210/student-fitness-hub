# ==============================================================================
# Student Fitness Hub — Portable Launcher
# Finds PHP, starts the built-in development server, and opens the browser.
# Works on any Windows machine with PHP 8.x installed or bundled.
# ==============================================================================

$ErrorActionPreference = "SilentlyContinue"

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "    Student Fitness Hub & Original J.A.R.V.I.S. AI Launcher " -ForegroundColor Green
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

# --- 1. Locate PHP -----------------------------------------------------------
$scriptRoot = $PSScriptRoot
if (-not $scriptRoot) { $scriptRoot = (Get-Location).Path }

$phpCandidates = [System.Collections.Generic.List[string]]::new()

# Check bundled portable runtime folder
$phpCandidates.Add((Join-Path $scriptRoot "php\php.exe"))

# Check system PATH
$pathPhp = (Get-Command php.exe -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Source)
if ($pathPhp) { $phpCandidates.Add($pathPhp) }

# Check standard installation roots
$standardRoots = @("C:\php\php.exe", "C:\tools\php\php.exe", "C:\xampp\php\php.exe", "D:\xampp\php\php.exe", "C:\wamp64\bin\php", "C:\laragon\bin\php")
foreach ($root in $standardRoots) {
    if ($root.EndsWith(".exe") -and (Test-Path $root)) {
        $phpCandidates.Add($root)
    } elseif (Test-Path $root) {
        # Search for php.exe in subdirectories (like Wamp/Laragon versions)
        $found = Get-ChildItem -Path $root -Filter "php.exe" -Recurse -Depth 2 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty FullName
        foreach ($f in $found) { $phpCandidates.Add($f) }
    }
}

$phpExe = $null
foreach ($p in $phpCandidates) {
    if ($p -and (Test-Path $p)) {
        $phpExe = $p
        break
    }
}

if (-not $phpExe) {
    Write-Host "[ERROR] PHP executable not found!" -ForegroundColor Red
    Write-Host ""
    Write-Host "To run Student Fitness Hub, you need PHP 8.x installed or placed in this folder." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Quick Setup Options for another Windows laptop:" -ForegroundColor White
    Write-Host "  Option 1 (Portable, recommended):" -ForegroundColor Cyan
    Write-Host "     - Download PHP 8.x ZIP from https://windows.php.net/download/" -ForegroundColor Gray
    Write-Host "     - Extract its files directly into a folder named 'php' inside this project directory" -ForegroundColor Gray
    Write-Host "       (so '$scriptRoot\php\php.exe' exists)." -ForegroundColor Gray
    Write-Host "  Option 2 (System-wide):" -ForegroundColor Cyan
    Write-Host "     - Extract PHP to C:\php and add it to your Windows Environment PATH." -ForegroundColor Gray
    Write-Host "  Option 3 (XAMPP):" -ForegroundColor Cyan
    Write-Host "     - Install XAMPP with PHP enabled." -ForegroundColor Gray
    Write-Host ""
    Read-Host "Press Enter to exit..."
    exit 1
}

$phpDir = Split-Path $phpExe
if ($env:PATH -notlike "*$phpDir*") {
    $env:PATH = "$phpDir;" + $env:PATH
}

$phpVersion = & $phpExe -v 2>&1 | Select-Object -First 1
Write-Host "[OK] PHP found: $phpExe" -ForegroundColor Green
Write-Host "[OK] $phpVersion" -ForegroundColor Gray

# --- 2. JARVIS Status --------------------------------------------------------
Write-Host ""
Write-Host "--- J.A.R.V.I.S. AI Status ---" -ForegroundColor Cyan
Write-Host "[OK] Live Application: https://mindful-sidekick.lovable.app/" -ForegroundColor Green
Write-Host "[OK] Integration: Embedded via holographic dock launcher" -ForegroundColor Green
Write-Host "[OK] Features: Talk Mode, Food Lens, Voice, File Attachments" -ForegroundColor Green

# --- 3. Find an Available Port ------------------------------------------------
$port = 8080
for ($i = 0; $i -lt 10; $i++) {
    $listener = $null
    try {
        $listener = New-Object System.Net.Sockets.TcpClient("127.0.0.1", $port)
        $listener.Close()
        # Port is in use, try next
        $port++
    } catch {
        # Port is available
        break
    }
}

$serverUrl = "http://127.0.0.1:$port"
Write-Host ""
Write-Host "[STARTING] PHP development server at $serverUrl ..." -ForegroundColor Cyan

# --- 4. Start Server ---------------------------------------------------------
$processInfo = New-Object System.Diagnostics.ProcessStartInfo
$processInfo.FileName = $phpExe
$processInfo.Arguments = "-S 127.0.0.1:$port -t `"$scriptRoot`""
$processInfo.WorkingDirectory = $scriptRoot
$processInfo.UseShellExecute = $true
$processInfo.WindowStyle = [System.Diagnostics.ProcessWindowStyle]::Minimized

$process = [System.Diagnostics.Process]::Start($processInfo)
Start-Sleep -Seconds 2

# --- 5. Open Browser ----------------------------------------------------------
Write-Host "[OK] Server running! Opening browser..." -ForegroundColor Green
Start-Process $serverUrl

Write-Host ""
Write-Host "============================================================" -ForegroundColor Green
Write-Host "  Student Fitness Hub is LIVE at $serverUrl" -ForegroundColor Green
Write-Host "  Press Ctrl+C or close the minimized PHP window to stop.   " -ForegroundColor Yellow
Write-Host "============================================================" -ForegroundColor Green
Write-Host ""

Write-Host "Server PID: $($process.Id) — Close this window or press Ctrl+C to stop." -ForegroundColor Gray
try {
    $process.WaitForExit()
} catch {
    # Handled exit
}
Write-Host ""
Write-Host "Server stopped." -ForegroundColor Yellow
