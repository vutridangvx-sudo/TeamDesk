@echo off
setlocal
pushd "%~dp0"
python -X utf8 mech_test.py
set "rc=%errorlevel%"
popd
pause
exit /b %rc%

