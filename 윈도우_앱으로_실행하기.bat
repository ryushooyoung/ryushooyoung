@echo off
chcp 65001 >nul
set "HTML=%~dp0내편소송도우미_v3_바로실행.html"
if not exist "%HTML%" (
  echo [오류] 같은 폴더에 내편소송도우미_v3_바로실행.html 파일이 있는지 확인해 주세요.
  pause
  exit /b 1
)
set "URI=file:///%HTML:\=/%"
set "EDGE1=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
set "EDGE2=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
set "CHROME1=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
set "CHROME2=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if exist "%EDGE1%" ( start "" "%EDGE1%" --app="%URI%" & exit /b 0 )
if exist "%EDGE2%" ( start "" "%EDGE2%" --app="%URI%" & exit /b 0 )
if exist "%CHROME1%" ( start "" "%CHROME1%" --app="%URI%" & exit /b 0 )
if exist "%CHROME2%" ( start "" "%CHROME2%" --app="%URI%" & exit /b 0 )
start "" "%HTML%"
exit /b 0
