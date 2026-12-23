@echo off
setlocal
pushd "%~dp0"
python -X utf8 team.py
if errorlevel 1 pause
popd
