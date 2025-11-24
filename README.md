# 🚀 Smad Backend - Waitlist API

## 🎯 Objective

The Smad Backend provides a robust REST API that powers the Smad waitlist platform. It enables developers and businesses to manage multiple waitlists programmatically, handle user authentication, store subscriber data, and integrate seamlessly with the frontend application. Built for scalability and performance, it allows focusing on product development rather than backend infrastructure.

## 📁 Related Repositories

- **Frontend Repository**: [Smad Frontend](https://github.com/Leoneldev532/smad-front-end)

## ✨ Features

- **RESTful API**: Comprehensive endpoints for managing users, projects, and subscribers.
- **User Management**: Authentication and user account handling with NextAuth.js integration.
- **Project Management**: Create and manage multiple waitlists across different projects.
- **Subscriber Handling**: Collect, update, and delete email subscribers with geolocation data.
- **Email Integration**: Ready for integration with email services like Resend.
- **Geolocation**: Automatic IP-based country detection for subscribers.
- **Database Management**: Prisma ORM with PostgreSQL for reliable data storage.
- **Error Handling**: Comprehensive middleware for error management and logging.
- **CORS Support**: Cross-origin resource sharing for frontend integration.

## 🔄 API Endpoints

### Email Management (v1)
- `POST /api/v1/email/save` - Add a new subscriber to a waitlist (requires private_key and project_id in body)
- `PUT /api/v1/email/update/:id` - Update subscriber email
- `DELETE /api/v1/email/delete/:id` - Remove a subscriber

### Email Management (v2)
- `POST /api/v2/email/save` - Enhanced endpoint for adding subscribers with additional validations

### Map Management
- `POST /api/v1/map/save` - Add links or resources to projects
- `GET /api/v1/map/` - Retrieve map links for a project

### User Management
- `GET /api/users/user-projects` - Get all projects for a user
- `GET /api/users/project-emails/:project_id` - Get all emails for a specific project

## 🔮 Future Improvements

- **Data Export**: Export subscriber data in CSV format for analysis.
- **Advanced Analytics**: Detailed reporting on subscriber growth and engagement.
- **Webhook Support**: Real-time notifications for new subscribers.
- **Rate Limiting**: API rate limiting and abuse prevention.
- **API Versioning**: Better versioning strategy for backward compatibility.
- **Caching**: Redis integration for improved performance.
- **Testing Suite**: Comprehensive unit and integration tests.
- **Documentation**: Auto-generated API documentation with Swagger.
- **Monitoring**: Application performance monitoring and alerting.

## 🛠️ Technologies Used

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Geolocation**: IPGeolocation API
- **HTTP Client**: Axios
- **Date Handling**: Day.js
- **Middleware**: CORS, Body-parser, Cookie-parser
- **Development**: Nodemon

## 🚀 Setup

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn
- PostgreSQL database

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/Leoneldev532/smad-back-end.git
   cd smad-back-end
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory and add the following variables:

   ```env
   DATABASE_URL=postgresql://username:password@localhost:5432/smad_db
   DIRECT_URL=postgresql://username:password@localhost:5432/smad_db
   IPGEOLOCATION_API_KEY=your-ipgeolocation-api-key
   PORT=5000
   ```

4. **Set up the database:**

   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. **Run the development server:**

   ```bash
   npm start
   ```

   The API will be available at [http://localhost:5000](http://localhost:5000).

## 📊 Database Schema

The application uses Prisma with PostgreSQL and includes the following main models:

- **User**: User accounts with authentication
- **Project**: Waitlist projects owned by users
- **Email**: Subscriber emails with geolocation data
- **Map**: Links and resources associated with projects
- **Subscription**: User subscription management
- **Account/Session**: NextAuth.js authentication tables

## 🔒 Security

- Input validation for all API endpoints
- UUID validation for resource IDs
- Email format validation
- CORS configuration for frontend integration
- Secure environment variable handling