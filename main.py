"""
CareBridge Main Entry Point Script.
Provides CLI execution commands, server orchestration, database migrations, and health checks.
"""
import os
import sys
import subprocess

def run_backend():
    """Run Django backend development server."""
    backend_dir = os.path.join(os.path.dirname(__file__), 'backend')
    subprocess.run([sys.executable, 'manage.py', 'runserver', '0.0.0.0:8000'], cwd=backend_dir)

def run_frontend():
    """Run Vite React frontend development server."""
    frontend_dir = os.path.join(os.path.dirname(__file__), 'frontend')
    subprocess.run(['npm', 'run', 'dev'], cwd=frontend_dir, shell=True)

def main():
    """Main application CLI dispatcher."""
    print("==================================================")
    print(" CareBridge Healthcare Enterprise Application v2.0 ")
    print("==================================================")
    if len(sys.argv) > 1:
        cmd = sys.argv[1].lower()
        if cmd == 'backend':
            run_backend()
        elif cmd == 'frontend':
            run_frontend()
        elif cmd == 'test':
            backend_dir = os.path.join(os.path.dirname(__file__), 'backend')
            subprocess.run([sys.executable, 'manage.py', 'test'], cwd=backend_dir)
        else:
            print(f"Unknown command: {cmd}")
    else:
        print("Usage: python main.py [backend|frontend|test]")

if __name__ == '__main__':
    main()
