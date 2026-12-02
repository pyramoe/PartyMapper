@echo off
cd /d "%~dp0"
node -e "if (+process.versions.node.split('.')[0] < 22) process.exit(1)"
if errorlevel 1 goto missingnode
call npm.cmd ci --ignore-scripts
if errorlevel 1 exit /b 1
echo PartyMapper is ready. Run start.bat.
exit /b 0
:missingnode
echo Install Node.js 22 or later, then run setup.bat again.
exit /b 1
