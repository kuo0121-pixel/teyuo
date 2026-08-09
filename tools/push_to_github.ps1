# 德毓官網 — 推送到 GitHub 並啟用 Pages
#
# 用法: powershell -ExecutionPolicy Bypass -File tools\push_to_github.ps1
#
# 前置:已完成 GitHub 認證。若尚未,先執行:
#   & "$env:ProgramFiles\GitHub CLI\gh.exe" auth login

$ErrorActionPreference = "Stop"
$gh = "$env:ProgramFiles\GitHub CLI\gh.exe"
$repo = "teyuo"

Set-Location (Split-Path $PSScriptRoot -Parent)

Write-Host "== 確認認證 ==" -ForegroundColor Cyan
& $gh auth status
$user = (& $gh api user --jq .login)
Write-Host "登入身分: $user" -ForegroundColor Green

Write-Host "`n== 建立倉庫 $user/$repo (public) 並推送 ==" -ForegroundColor Cyan
& $gh repo create $repo --public --source=. --remote=origin --push `
    --description "德毓印刷 TEYUO 官方網站 — 中英雙語靜態網站,含 2002-2019 舊站考古史料"

Write-Host "`n== 啟用 GitHub Pages(來源:GitHub Actions)==" -ForegroundColor Cyan
try {
    & $gh api "repos/$user/$repo/pages" -X POST -f "build_type=workflow" | Out-Null
    Write-Host "Pages 已啟用,workflow 將自動部署 site/ 目錄" -ForegroundColor Green
} catch {
    Write-Host "API 啟用失敗,請手動設定:" -ForegroundColor Yellow
    Write-Host "  Settings > Pages > Source 選 'GitHub Actions'" -ForegroundColor Yellow
}

Write-Host "`n== 完成 ==" -ForegroundColor Cyan
Write-Host "倉庫:  https://github.com/$user/$repo"
Write-Host "網站:  https://$user.github.io/$repo/"
Write-Host "部署狀態: https://github.com/$user/$repo/actions"
Write-Host "(首次部署約需 1-2 分鐘)"
