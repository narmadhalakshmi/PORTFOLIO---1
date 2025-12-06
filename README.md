# Portfolio Management Application

A modern, full-stack portfolio application built with React, Spring Boot, and MySQL, fully containerized with Docker.

## 🚀 Tech Stack

- **Frontend**: React 18 with modern CSS animations and glassmorphism
- **Backend**: Java Spring Boot 3.2.0 with REST API
- **Database**: MySQL 8.0
- **Containerization**: Docker & Docker Compose

## 📋 Features

- ✨ Modern, animated portfolio UI with glassmorphism design
- 📝 Contact form with real-time validation
- 🔄 RESTful API for contact submissions
- 🗄️ MySQL database for data persistence
- 🐳 Complete Docker containerization
- 📱 Responsive design for all devices

## 🏗️ Project Structure

```
portfoliomanagement/
├── backend/                 # Spring Boot backend
│   ├── src/
│   │   └── main/
│   │       ├── java/com/portfolio/backend/
│   │       │   ├── BackendApplication.java
│   │       │   ├── controller/
│   │       │   │   └── ContactController.java
│   │       │   ├── entity/
│   │       │   │   └── Contact.java
│   │       │   ├── dto/
│   │       │   │   └── ContactRequest.java
│   │       │   └── repository/
│   │       │       └── ContactRepository.java
│   │       └── resources/
│   │           └── application.properties
│   ├── pom.xml
│   └── Dockerfile
├── frontend/               # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Portfolio.jsx
│   │   │   ├── Portfolio.css
│   │   │   ├── ContactForm.jsx
│   │   │   └── ContactForm.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── nginx.conf
│   └── Dockerfile
├── database/
│   └── init.sql           # MySQL initialization script
├── docker-compose.yml
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Docker Desktop installed and running
- Docker Compose installed
- At least 4GB of RAM available for Docker

### Running the Application

1. **Clone or navigate to the project directory**:
   ```bash
   cd /Users/pavankumarpotta/Workspace/portfoliomanagement
   ```

2. **Build and start all services**:
   ```bash
   docker-compose up --build
   ```

3. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080
   - MySQL: localhost:3306

4. **Stop the application**:
   ```bash
   docker-compose down
   ```

5. **Stop and remove all data** (including database):
   ```bash
   docker-compose down -v
   ```

## 📡 API Documentation

### Contact Form Submission

**Endpoint**: `POST /api/contact`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I would like to connect!"
}
```

**Success Response** (201 Created):
```json
{
  "success": true,
  "message": "Contact submitted successfully!",
  "id": 1
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "message": "Email is required"
}
```

## 🗄️ Database Schema

### Contacts Table

| Column     | Type         | Description                    |
|------------|--------------|--------------------------------|
| id         | BIGINT       | Primary key (auto-increment)   |
| name       | VARCHAR(255) | Contact name                   |
| email      | VARCHAR(255) | Contact email                  |
| message    | TEXT         | Contact message                |
| created_at | TIMESTAMP    | Record creation timestamp      |

## 🔍 Viewing Database Contents

To view contacts stored in the database:

```bash
docker exec -it mysql-db mysql -u root -prootpassword portfolio -e "SELECT * FROM contacts;"
```

## 🐳 Docker Services

### MySQL Database
- **Container**: `mysql-db`
- **Port**: 3306
- **Credentials**: root/rootpassword
- **Database**: portfolio
- **Volume**: mysql-data (persistent storage)

### Backend (Spring Boot)
- **Container**: `portfolio-backend`
- **Port**: 8080
- **Dependencies**: mysql-db
- **Auto-restart**: yes

### Frontend (React + Nginx)
- **Container**: `portfolio-frontend`
- **Port**: 3000 (mapped to container port 80)
- **Dependencies**: backend
- **Auto-restart**: yes

## 🛠️ Development

### Running Backend Locally (without Docker)

1. Start MySQL locally or use Docker:
   ```bash
   docker run -d -p 3306:3306 -e MYSQL_ROOT_PASSWORD=rootpassword -e MYSQL_DATABASE=portfolio mysql:8.0
   ```

2. Update `application.properties` to use localhost:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/portfolio
   ```

3. Run Spring Boot:
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

### Running Frontend Locally (without Docker)

1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```

2. Start development server:
   ```bash
   npm start
   ```

3. Frontend will be available at http://localhost:3000

## 📝 Portfolio Information

The portfolio showcases:
- **Name**: Monika
- **Education**: 3rd Year B.Tech at KLU University
- **Focus**: Full Stack Development
- **Tech Stack**: React, Java, Spring Boot, MySQL, Docker

## 🎨 Design Features

- Glassmorphism UI effects
- Smooth animations and transitions
- Floating background shapes
- Gradient color schemes
- Responsive layout
- Dark mode aesthetic
- Interactive hover effects

## 🔧 Troubleshooting

### Port already in use
If ports 3000, 8080, or 3306 are already in use, you can either:
- Stop the conflicting service
- Change the ports in `docker-compose.yml`

### Backend cannot connect to MySQL
- Ensure MySQL container is healthy: `docker-compose ps`
- Check backend logs: `docker logs portfolio-backend`

### Frontend cannot connect to Backend
- Verify backend is running: `curl http://localhost:8080/api/contact`
- Check CORS configuration in `ContactController.java`

## 📄 License

This project is created for educational purposes.

## 👤 Author

**Monika**  
3rd Year B.Tech Student  
KLU University
