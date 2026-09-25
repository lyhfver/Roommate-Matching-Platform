@echo off
rem ============================================================
rem RoommateHub - one-click backend launcher
rem Auto-detect local JDK 17 / Maven (ASCII only, codepage safe)
rem ============================================================
setlocal
cd /d %~dp0

rem ---- locate JDK 17 ----
set "JAVA_HOME="
for %%p in (
  "C:\Users\12573\.jdks\ms-17.0.15"
  "D:\dsh-test\tools\jdk17"
) do (
  if not defined JAVA_HOME if exist "%%~p\bin\java.exe" set "JAVA_HOME=%%~p"
)
if not defined JAVA_HOME (
  echo [ERROR] JDK 17 not found. Install JDK 17 and edit this script.
  exit /b 1
)

rem ---- locate Maven ----
set "MVN_CMD="
for %%p in (
  "D:\IDE\IntelliJ IDEA 2023.3.4\plugins\maven\lib\maven3\bin\mvn.cmd"
  "D:\IDE\IntelliJ IDEA 2023.1.3\plugins\maven\lib\maven3\bin\mvn.cmd"
  "C:\Program Files\JetBrains\PyCharm 2023.1.4\plugins\maven\lib\maven3\bin\mvn.cmd"
) do (
  if not defined MVN_CMD if exist "%%~p" set "MVN_CMD=%%~p"
)
if not defined MVN_CMD (
  echo [ERROR] Maven not found. Install Maven and edit this script.
  exit /b 1
)

echo [INFO] JAVA_HOME=%JAVA_HOME%
echo [INFO] MVN_CMD=%MVN_CMD%
echo [INFO] Starting backend at http://localhost:8080 ...
call "%MVN_CMD%" -f backend\pom.xml spring-boot:run
endlocal
