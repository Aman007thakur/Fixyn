# Fixyn

### Every fix, one place.

Fixyn is a full-stack MERN marketplace that connects customers with local professionals for home repairs, maintenance, and device services.

From finding an electrician or plumber to getting an AC, appliance, laptop, or mobile phone repaired, Fixyn brings service requests, professional quotes, bookings, and service history together in one platform.

The platform focuses on **trust and transparency**. Reviews are tied to verified jobs, and customers can maintain a Service Passport containing the service history of their appliances and products.

---

## Features

### Customer Features

- Register and log in securely.
- Search and filter local technicians.
- Request home repair, maintenance, and device services.
- Get optional AI-assisted service category suggestions.
- Compare technician quotes side by side.
- Accept a quote and create a booking.
- Track booking status and job progress.
- Confirm job completion.
- Leave reviews for verified jobs.
- Browse a Service Passport containing service history for appliances and products.
- Receive in-app notifications for important updates.

### Technician Features

- Register and create a professional profile.
- Set service categories, pricing, service areas, and availability.
- Add work photos to showcase services.
- Browse open service requests.
- Submit quotes to customers.
- Manage bookings and job status.
- Add service notes, with optional AI-powered summarization.
- Mark jobs as completed.
- Reply to customer reviews.
- Receive notifications about requests, bookings, and reviews.

### Trust & Verification

- Reviews can only be submitted for jobs that customers have explicitly confirmed as complete.
- Technicians cannot independently verify their own jobs.
- Verified-job status is enforced by the backend.
- Customer Service Passports provide a record of service history for appliances and products.

### Additional Features

- In-app notifications and optional email notifications.
- Browser-based geolocation for technician search.
- Distance-based technician discovery.
- Optional AI-assisted category suggestions and service-note summarization.
- Graceful fallbacks when third-party API keys are not configured.

---

## Tech Stack

### Frontend

- React 18
- Vite 8
- Tailwind CSS
- Axios
- React Router

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose 9
- JSON Web Token (JWT) Authentication
- bcryptjs


### Optional Integrations

- Cloudinary — image hosting
- Nodemailer — email notifications
- OpenAI API — AI-assisted category suggestions and service-note summarization
- Google Maps API — reserved for future geocoding and autocomplete enhancements

---

## Project Structure

```text
Fixyn/
├── client/                       # React + Vite frontend
│   ├── src/
│   │   ├── api/                  # API client and resource modules
│   │   ├── components/            # Shared UI components
│   │   ├── context/               # Authentication context
│   │   ├── pages/                  # Application pages
│   │   │   ├── customer/           # Customer dashboard pages
│   │   │   └── technician/         # Technician dashboard pages
│   │   ├── App.jsx                # Route definitions
│   │   └── main.jsx                # Application entry point
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/                         # Express + MongoDB backend
│   ├── config/                     # Database and service configuration
│   ├── controllers/                 # Request handlers and business logic
│   ├── middleware/                  # Authentication and validation
│   ├── models/                      # Mongoose schemas
│   ├── routes/                      # API routes
│   ├── seed/                        # Demo data
│   ├── utils/                        # Shared utilities
│   └── server.js                    # Backend entry point
│
└── README.md
```

---

## Getting Started

Follow these instructions to run Fixyn locally.

### Prerequisites

Install the following:

- Node.js 20.19.0 or higher (Node.js 24 recommended)
- [MongoDB Community Server 6.0 or higher](https://www.mongodb.com/try/download/community) or a MongoDB Atlas database
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone <your-github-repository-url>
cd Fixyn
```

### 2. Configure the Backend

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm ci  
```

Copy the example environment file:

```bash
cp .env.example .env
```

On Windows Command Prompt, you can use:

```cmd
copy .env.example .env
```

Open `server/.env` and configure at least the following:

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173

MONGO_URI=mongodb://127.0.0.1:27017/fixyn
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
```

**Important:** Use a strong, unique value for `JWT_SECRET`. Never commit your `.env` file or expose real credentials in a public repository.

### 3. Start the Backend

Make sure your MongoDB server is running.

From the `server` directory, run:

```bash
npm run dev
```

The backend should start at:

Backend URL: http://localhost:5000

## Backend Deployment

- Hosting: Render
- Runtime: Node.js 24
- Database: MongoDB Atlas
- Backend URL: https://fixyn-api.onrender.com
- Health endpoint: /api/health
- Readiness endpoint: /api/ready

The backend is deployed independently of the frontend.
Environment secrets are managed through the hosting platform.



### 4. Configure the Frontend

Open a new terminal and navigate to the client directory:

```bash
cd client
```

Install frontend dependencies:

```bash
npm ci
```

Create a `client/.env` file with the following:

```env
VITE_API_URL=http://localhost:5000
```

### 5. Start the Frontend

From the `client` directory, run:

```bash
npm run dev
```

Open the application in your browser:

Frontend URL: http://localhost:5173

You should now be able to use Fixyn locally.

---

## Environment Variables

### Backend

| Variable              | Required | Description                                  |
| --------------------- | -------- | -------------------------------------------- |
| `MONGO_URI`           | Yes      | MongoDB connection string                    |
| `JWT_SECRET`          | Yes      | Secret used to sign authentication tokens    |
| `PORT`                | No       | Backend port; defaults to `5000`             |
| `CLIENT_URL`          | No       | Frontend origin used for CORS                |
| `CLOUDINARY_*`        | No       | Optional image hosting configuration         |
| `SMTP_*`              | No       | Optional email delivery configuration        |
| `EMAIL_FROM`          | No       | Sender address for email notifications       |
| `OPENAI_API_KEY`      | No       | Enables real AI-assisted features            |
| `OPENAI_MODEL`        | No       | OpenAI model configuration                   |
| `GOOGLE_MAPS_API_KEY` | No       | Reserved for future map-related enhancements |

### Frontend

| Variable       | Description                                               |
| -------------- | --------------------------------------------------------- |
| `VITE_API_URL` | Backend API base URL, for example `http://localhost:5000` |

---

## API Health Monitoring

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Checks API availability |
| GET | `/api/ready` | Reports database connection readiness and server uptime |

The readiness endpoint returns HTTP 200 when MongoDB
is connected and HTTP 503 when the connection is unavailable.

## Security and Reliability

- JWT-based authentication
- Bcrypt password hashing
- Environment variable validation
- Authentication rate limiting
- Helmet security middleware
- Centralized API error handling
- Environment secret protection
- Database readiness monitoring
- Dependency security auditing

Run dependency security audits from the client and server directories:

```bash
npm audit
```
## Demo Accounts

After configuring the backend and running the seed script, demo accounts can be used to explore the application.

From the `server` directory, run:

```bash
npm run seed
```

The demo password for the accounts below is:

```text
password123
```

| Role                            | Email                           |
| ------------------------------- | ------------------------------- |
| Customer                        | `aarav@Fixyn.demo`              |
| Customer                        | `priya@fixyn.demo`              |
| Technician — AC Repair          | `suresh.ac@fixyn.demo`          |
| Technician — Electrical         | `rajesh.electrician@fixyn.demo` |
| Technician — Plumbing           | `mohit.plumber@fixyn.demo`      |
| Technician — Appliance Repair   | `deepak.appliance@fixyn.demo`   |
| Technician — Laptop/Mobile      | `amit.laptop@fixyn.demo`        |
| Technician — Carpentry/Painting | `vikram.carpenter@fixyn.demo`   |
| Admin                           | `admin@fixyn.demo`              |

The seed data includes sample requests, quotes, bookings, and a verified job so that the main workflow can be explored.

**For a public deployment:** Do not leave demo accounts with predictable passwords enabled in a production environment.

---

## Verified Job Workflow

Fixyn's review system is designed around a verified service workflow:

```text
Customer creates a service request
          ↓
Technician submits a quote
          ↓
Customer compares and accepts a quote
          ↓
Booking is created
          ↓
Technician starts the job
          ↓
Technician adds service notes (optional)
          ↓
Technician marks the job completed
          ↓
Customer confirms completion
          ↓
Booking becomes VERIFIED
          ↓
Customer can leave a review
          ↓
Verified service history can be recorded
```

A review can only be created for a booking with verified status. This rule is enforced on the backend rather than relying only on frontend behavior.

---

## MongoDB Atlas Configuration

Fixyn supports both local MongoDB and MongoDB Atlas.

To use Atlas:

1. Create an Atlas cluster and database user.
2. Authorize your current IP address.
3. Copy the Node.js driver connection string.
4. Set MONGO_URI in server/.env using the fixyn database.
5. Restart the backend and verify /api/ready.

Keep actual database credentials private.

Local and cloud databases are independent.
Switching databases does not migrate existing data.


## AI & Geolocation

### AI Features

When configured with an OpenAI API key, Fixyn can provide:

- AI-assisted service category suggestions.
- Summarization of technician service notes.

Without an API key, the application uses keyword-based fallback behavior for these features. AI suggestions are intended to assist users and are not professional diagnoses.

### Geolocation

Technician search uses browser geolocation and distance calculation to help customers find nearby professionals.

A Google Maps API key is not required for the existing distance-based search functionality. The Google Maps configuration is reserved for possible future enhancements such as address autocomplete.

---

## Production Build

To build the frontend for production:

```bash
cd client
npm run build
```

The build output is generated in:

```text
client/dist
```

For deployment, host the frontend using a static hosting provider and run the backend on a server or hosting platform that supports Node.js and MongoDB connectivity.

Configure the production environment variables, including the frontend origin and backend API URL, according to your deployment setup.

---
## Development Roadmap

- [x] Core marketplace functionality
- [x] Customer and technician authentication
- [x] Service requests and quotation management
- [x] Verified booking and review system
- [x] Environment configuration
- [x] Centralized API error handling
- [x] Database readiness monitoring
- [x] Dependency security improvements
- [ ] Cloud database integration
- [ ] Full-stack production deployment
- [ ] Animated and responsive UI redesign
- [ ] Advanced authentication and security
- [ ] Online payment integration
- [ ] Conversational AI assistant
- [ ] Real-time messaging
- [ ] Admin dashboard
- [ ] Automated testing and CI/CD
- [ ] Progressive Web App support

## Future Improvements

Potential future enhancements include:

- Improved location and address autocomplete.
- Additional service-provider verification options.
- More advanced search and filtering.
- Enhanced notification preferences.
- Additional analytics and service-history insights.
- Production deployment and performance improvements.

---

## Project Disclaimer

Fixyn is a portfolio and learning project built to demonstrate full-stack web development concepts, including authentication, role-based access, service marketplaces, booking workflows, and verified reviews.

It is not affiliated with any real-world repair marketplace or service provider.

---

## Build

**Aman**

B.Tech Student | Full-Stack Development | Software Engineering
