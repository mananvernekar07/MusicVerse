@echo off
setlocal EnableExtensions
cd /d "%~dp0"

title MUSICVERSE DEPLOYMENT
 echo.
 echo ==========================================
 echo          MUSICVERSE DEPLOYMENT
 echo ==========================================
 echo.

where git >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed or not in PATH.
    goto :fail
)
where firebase >nul 2>&1
if errorlevel 1 (
    echo ERROR: Firebase CLI is not installed or not in PATH.
    echo Install with: npm install -g firebase-tools
    goto :fail
)
where gh >nul 2>&1
if errorlevel 1 (
    echo ERROR: GitHub CLI is required to publish versioned releases.
    echo Install from https://cli.github.com/ and run: gh auth login
    goto :fail
)

 echo Checking GitHub CLI authentication...
 gh auth status >nul 2>&1
 if errorlevel 1 (
    echo ERROR: GitHub CLI is not authenticated.
    echo Run: gh auth login
    goto :fail
 )

 echo Checking repository and branch...
 git rev-parse --is-inside-work-tree >nul 2>&1
 if errorlevel 1 (
    echo ERROR: This folder is not a Git repository.
    goto :fail
 )
 for /f "delims=" %%B in ('git branch --show-current') do set "branch=%%B"
 if not "%branch%"=="main" (
    echo ERROR: You are on branch "%branch%". Switch to main before deploying.
    goto :fail
 )

 echo.
 set /p "msg=Commit message (what changed): "
 if not defined msg set "msg=Update MusicVerse"
 echo.
 set /p "tag=Release version (example v1.0.1): "
 if not defined tag (
    echo ERROR: A release version is required.
    goto :fail
 )
 echo(%tag%| findstr /r /x "v[0-9][0-9]*\.[0-9][0-9]*\.[0-9][0-9]*" >nul
 if errorlevel 1 (
    echo ERROR: Use vMAJOR.MINOR.PATCH format, e.g. v1.0.1
    goto :fail
 )

 git rev-parse --verify "refs/tags/%tag%" >nul 2>&1
 if not errorlevel 1 (
    echo ERROR: Tag %tag% already exists locally.
    goto :fail
 )
 set "remoteTag="
 for /f "delims=" %%T in ('git ls-remote --tags origin "refs/tags/%tag%"') do set "remoteTag=%%T"
 if defined remoteTag (
    echo ERROR: Tag %tag% already exists on GitHub.
    goto :fail
 )

 echo.
 echo === Checking and committing changes ===
 git add -A
 if errorlevel 1 goto :gitfail
 git diff --cached --quiet
 if errorlevel 1 (
    git commit -m "%msg%"
    if errorlevel 1 goto :gitfail
 ) else (
    echo No file changes to commit. The release will use the current commit.
 )

 echo.
 echo === Pushing source code to GitHub ===
 git push origin main
 if errorlevel 1 goto :gitfail

 echo.
 echo === Pushing optional backup remote ===
 git remote get-url backup >nul 2>&1
 if errorlevel 1 (
    echo No "backup" remote configured. Skipping backup push.
 ) else (
    git push backup main
    if errorlevel 1 echo WARNING: Backup push failed; continuing with the main deployment.
 )

 echo.
 echo === Deploying MusicVerse to Firebase Hosting ===
 firebase deploy --only hosting
 if errorlevel 1 (
    echo ERROR: Firebase deployment failed. No release tag was created.
    goto :fail
 )

 echo.
 echo === Creating version tag %tag% ===
 git tag -a "%tag%" -m "MusicVerse %tag%"
 if errorlevel 1 goto :gitfail
 git push origin "%tag%"
 if errorlevel 1 (
    echo ERROR: Deployment succeeded, but pushing the tag failed.
    echo Retry with: git push origin "%tag%"
    goto :fail
 )

 echo.
 echo === Publishing GitHub Release %tag% ===
 gh release create "%tag%" --title "MusicVerse %tag%" --generate-notes
 if errorlevel 1 (
    echo ERROR: The tag was pushed, but GitHub Release creation failed.
    echo Retry with: gh release create "%tag%" --title "MusicVerse %tag%" --generate-notes
    goto :fail
 )

 echo.
 echo ==========================================
 echo       DEPLOYMENT AND RELEASE COMPLETE
 echo ==========================================
 echo Website: https://musicverse0007.web.app/
 echo GitHub Releases: https://github.com/mananvernekar07/MusicVerse/releases
 echo This release: https://github.com/mananvernekar07/MusicVerse/releases/tag/%tag%
 echo.
 echo GitHub will generate release notes from commits since the previous release.
 echo Press Ctrl+F5 in your browser to load the latest website.
 echo.
 pause
 exit /b 0

:gitfail
echo.
echo ERROR: A Git operation failed. Review the message above.
goto :fail

:fail
echo.
echo Process stopped. Fix the issue and run deploy.bat again.
pause
exit /b 1
