# PropSoch Expense Tracker API

A Node.js backend application that allows users to track shared expenses and calculate running balances between friends.

## Features

- **User Management**: Create and manage user profiles securely.
- **Expense Tracking**: Add detailed expenses including total value, payer, participants, and currency.
- **Multi-Currency Support**: Add expenses in various currencies (Rupees, USD, EUR, GBP). The system automatically converts and normalizes these values for balance calculations.
- **Smart Balances**: An intelligent endpoint that calculates precisely how much a user owes (or is owed by) every other individual user they share bills with.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **ORM**: Sequelize (for clear, secure, object-oriented database queries)

---

##  Setup Instructions

### 1. Prerequisites
Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- [MySQL](https://www.mysql.com/)

### 2. Clone the Repository
Clone the project to your local machine and navigate into the directory:
```bash
# Clone your repository here
cd PropSoch-Assignment
```

### 3. Install Dependencies
Install all required Node packages:
```bash
npm install
```

### 4. Database Setup
1. Open your MySQL client (e.g., MySQL Workbench or CLI).
2. Create a new database for the application:
```sql
CREATE DATABASE propsochdb; 
```

### 5. Environment Variables
1. Create a `.env` file in the root directory.
2. You can use `.env.example` as a template. Add your MySQL credentials:
```env
DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_HOST=localhost
```

### 6. Run the Application
Start the development server. Sequelize will automatically sync your models and create the necessary tables in your database.
```bash
npm start
```

The server should now be running on `http://localhost:4000`.

---

## Testing the API
You can test the endpoints using Postman. Import the provided `PropSoch_Assignment.postman_collection.json` file into Postman to see all available requests (Create User, Add Expense, Get User Balances, etc.).

### Generating Mock Data
To quickly test the application without manually creating users, you can run the included generation script:
```bash
node src/generate_users.js
```
This will automatically populate your database with 5 test users.
