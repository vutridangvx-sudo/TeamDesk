@echo off
setlocal
pushd "%~dp0"
python -X utf8 desk.py %*
set "rc=%errorlevel%"
popd
if not "%rc%"=="0" if not defined TEAMDESK_NO_PAUSE pause
exit /b %rc%
