@echo off
rem Yerel dogrulama: test, gitleaks, npm audit. Cift tikla.
chcp 65001 >nul
set "GITBASH=%ProgramFiles%\Git\bin\bash.exe"
if not exist "%GITBASH%" (echo Git Bash bulunamadi: %GITBASH% & pause & exit /b 1)
"%GITBASH%" "%~dp0kontrol.sh"
echo.
pause
