# Advertisement Management System

A Laravel-based system for creating, tracking, and delivering advertisements with impression and click tracking capabilities.

## Features

- Create advertisements with text and images
- Automatic HTML generation for ads
- Impression and click tracking
- Downloadable ad packages (HTML + JS)
- RESTful API endpoints
- Responsive ad design
- Real-time event tracking

## Requirements

- PHP >= 8.0
- Laravel >= 8.0
- MySQL/PostgreSQL
- Composer
- Node.js & NPM (for frontend assets)

## Installation (Ubuntu)

1. Run `make init`
2. Run `make build`
3. Run `make up ARGS="-d"` to start the containers.
4. Run `make setup` to initialize defaults.

Sometimes you may have to wait until mariadb intializes properly. If you get an error on `make setup`, retry it in 5 minutes.

## Development

1. Run `make exec app_bash` to enter application container
2. Run `make exec frontend_bash` to enter frontend container

### HINT

To pass arguments, use ARGS like this:
`make up ARGS="-d"`
`make logs ARGS="app"`

A modern web application for creating, displaying, and tracking advertisements with detailed analytics.


## Installation (Windows)

1. Clone the repository:
```bash
cd [project-directory]
```

2. Install PHP dependencies:
```bash
composer install
```

3. Copy the environment file:
```bash
cp .env.example .env
```

4. Generate application key:
```bash
php artisan key:generate
```

5. Configure your database in `.env` file:
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=your_database
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

6. Run migrations:
```bash
php artisan migrate
```

7. Create storage link and:
```bash
php artisan storage:link
```

8. Start redis server:
```
php artisan queue:work redis
```

## API Endpoints

### Create Advertisement
```
POST /api/ads
Content-Type: multipart/form-data

Parameters:
- text: string (required)
- image: file (required, max 2MB)
```

### Track Ad Events
```
POST /api/ads/{id}/track/{type}
Content-Type: application/json

Parameters:
- type: string (impression|click)
```

### Get Advertisement
```
GET /api/ads/{id}
```

### Download Advertisement Package
```
GET /api/ads/{id}/download
```

## Ad Package Structure

When an advertisement is created, the system generates:
- An HTML file with responsive design
- A JavaScript file for tracking impressions and clicks
- Both files are bundled in a downloadable ZIP package

## Tracking Events

The system automatically tracks:
- Ad impressions (when the ad is loaded)
- Ad clicks (when the ad image is clicked)

## Security

- Image upload validation
- File size restrictions
- Secure file storage
- API authentication (to be implemented)
