@echo off
echo ========================================
echo 心情日记 PWA 应用启动中...
echo ========================================
echo.
echo 正在启动本地服务器...
echo 请在浏览器中访问: http://localhost:8000
echo.
echo 按 Ctrl+C 可以停止服务器
echo ========================================
echo.

python -m http.server 8000
