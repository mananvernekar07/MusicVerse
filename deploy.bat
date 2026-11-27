@echo off
cd /d "%~dp0"
echo.
set /p msg=Describe your change (or just press Enter): 
if "%msg%"=="" set msg=Update site
echo.
echo === Saving changes to GitHub ===
git add .
git commit -m "%msg%"
git push origin main
echo.
echo === Saving a backup copy to the backup repo ===
git push backup main
echo.
echo === Updating the Firebase site ===
call firebase deploy
echo.
echo Done. Press Ctrl+Shift+R on the website to see the update.
pause
