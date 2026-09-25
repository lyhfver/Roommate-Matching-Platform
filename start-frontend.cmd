@echo off
rem ============================================================
rem RoommateHub - one-click frontend launcher (http://localhost:5173)
rem ASCII only, codepage safe
rem ============================================================
setlocal
cd /d %~dp0\frontend

if not exist node_modules (
  echo [INFO] First run: installing dependencies...
  call npm install --no-audit --no-fund
  if errorlevel 1 (
    echo [ERROR] npm install failed.
    exit /b 1
  )
)

echo [INFO] Starting frontend at http://localhost:5173 ...
call npm run dev
endlocal
