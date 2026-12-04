@echo off
rem Yerel dogrulama: test, gitleaks, npm audit. Cift tikla.
rem Harici komutlar bu klasorden degil, sistem yolundan calissin (sahte chcp.exe vb.).
set NoDefaultCurrentDirectoryInExePath=1
"%SystemRoot%\System32\chcp.com" 65001 >nul
set "GITBASH=%ProgramFiles%\Git\bin\bash.exe"
if not exist "%GITBASH%" (echo Git Bash bulunamadi: %GITBASH% & pause & exit /b 1)
"%GITBASH%" "%~dp0kontrol.sh"
echo.
pause
