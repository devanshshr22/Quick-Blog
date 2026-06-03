# Quick Blog

A full-stack AI-powered blogging platform that allows users to create, manage, and publish blogs efficiently. The application integrates AI-assisted content generation, secure media storage, and a scalable database architecture to provide a modern blogging experience.

## Features

### AI Blog Generation
- Generate blog content using AI.
- Helps users create high-quality drafts quickly.
- Reduces the time required for content creation.

### Blog Management
- Create, edit, update, and delete blogs.
- Rich content publishing workflow.
- User-friendly interface for managing articles.

### Image Upload & Cloud Storage
- Integrated with ImageKit for image hosting and optimization.
- Secure cloud-based storage for blog images.
- Fast image delivery through CDN support.

### User Authentication
- Secure user registration and login.
- Protected routes and personalized content management.

### Database Management
- MongoDB used for storing:
  - User information
  - Blog posts
  - Metadata
  - Application data

### Responsive Design
- Optimized for desktop, tablet, and mobile devices.

---

## Tech Stack

### Frontend
- React.js
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB

### Cloud Storage
- ImageKit

### AI Integration
- AI-powered blog content generation

---

## Project Structure

```text
Quick-Blog/
│
├── client/          # Frontend Application
│
├── server/          # Backend APIs and Services
│
├── README.md
│
└── .gitignore
```

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/Quick-Blog.git
cd Quick-Blog
```

### Install Dependencies

Frontend:

```bash
cd client
npm install
```

Backend:

```bash
cd ../server
npm install
```

### Configure Environment Variables

Create a `.env` file in the server directory and add:

```env
MONGODB_URI=your_mongodb_connection_string
IMAGEKIT_PUBLIC_KEY=your_public_key
IMAGEKIT_PRIVATE_KEY=your_private_key
IMAGEKIT_URL_ENDPOINT=your_url_endpoint
AI_API_KEY=your_api_key
```

### Run the Application

Backend:

```bash
npm run server
```

Frontend:

```bash
npm run dev
```

---

## Future Enhancements

- Blog categorization and tags
- AI-powered blog summarization
- Blog recommendation system
- Comments and reactions
- Dashboard

---


## Author

Devansh Shrivastava
