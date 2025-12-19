@echo off
echo ========================================
echo Resume Analyzer Backend Setup
echo ========================================
echo.

echo [1/3] Installing Python dependencies...
pip install -r requirements.txt

echo.
echo [2/3] Training ML model...
python train_model.py

echo.
echo [3/3] Setup complete!
echo.
echo To start the server, run: python app.py
echo.
pause
