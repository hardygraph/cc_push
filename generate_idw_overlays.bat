@echo off
echo ================================================================
echo IDW Rainfall Interpolation Generator - 3 Modes
echo ================================================================
echo.
echo Generating rainfall overlays for:
echo   - NOWCAST: 24 hours (hourly)
echo   - NEARCAST: 72 hours (3-hourly)
echo   - FORECAST: 7 days (daily)
echo.
echo ================================================================
echo.

py rainfall_idw_3modes.py

echo.
echo ================================================================
echo Generation Complete!
echo ================================================================
echo.
echo Check the following directories:
echo   - rainfall_overlays_nowcast\
echo   - rainfall_overlays_nearcast\
echo   - rainfall_overlays_forecast\
echo.
echo Press any key to exit...
pause >nul
