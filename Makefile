# CareBridge Automation Makefile
.PHONY: install build run test clean

install:
	@echo "Installing backend and frontend dependencies..."
	cd backend && pip install -r requirements.txt
	cd frontend && npm install

build:
	@echo "Building production bundles..."
	cd frontend && npm run build

run:
	@echo "Launching CareBridge healthcare application..."
	python main.py backend

test:
	@echo "Executing comprehensive test suite..."
	cd backend && python manage.py test
	cd frontend && npm test

clean:
	@echo "Cleaning transient build artifacts..."
	rm -rf frontend/dist backend/__pycache__
