# Slooze Food Delivery App (Full Stack)

A sophisticated **Role-Based Access Control (RBAC)** food ordering application built with **Next.js 14**, **PostgreSQL**, and **Prisma**.

This project goes beyond a standard ordering app by implementing a **Table-Service POS (Point of Sale) Architecture** and strict **Attribute-Based Access Control (ABAC)** to restrict data access by country (India vs. USA).

## 🚀 Tech Stack

-   **Framework:** Next.js (App Router, Server Actions)
-   **Database:** PostgreSQL (via Prisma ORM)
-   **Authentication:** NextAuth.js with Credentials Provider
-   **Security:** Bcrypt for password hashing, Server-Side Validation
-   **Styling:** Tailwind CSS
-   **Type Safety:** TypeScript (Strict Mode)

## ✨ Key Features

### 1. Role-Based Access Control (RBAC)

Strict permission gating based on user roles:

| Feature                        | Admin       | Manager           | Member            |
| :----------------------------- | :---------- | :---------------- | :---------------- |
| **View Menu**                  | ✅ (Global) | ✅ (Country Only) | ✅ (Country Only) |
| **Open Table / Add Items**     | ✅          | ✅                | ✅                |
| **Remove Items**               | ✅          | ✅                | ❌                |
| **Checkout / Collect Payment** | ✅          | ✅                | ❌                |
| **Cancel Order**               | ✅          | ✅                | ❌                |
| **View Global History**        | ✅          | ❌                | ❌                |
| **Modify Payment Records**     | ✅          | ❌                | ❌                |

### 2. Country-Based Data Isolation (Bonus Objective)

-   **Data Scoping:** Users and Restaurants are assigned a `Country` (`INDIA` or `USA`).
-   **Managers/Members:** Can strictly only view and interact with data in their assigned country.
-   **Admin Override:** The Admin (Nick Fury) has a global view and can manage operations in both countries simultaneously.

### 3. Advanced Table-Service Workflow (Extra Feature)

Instead of a simple "Personal Cart", this app implements a realistic Restaurant Floor Plan logic:

-   **Waiters (Members):** Select a specific Table (e.g., "Table 5") and add items. They _cannot_ collect payment.
-   **Managers:** View a real-time **Dashboard** of all active tables. They can open a table, **remove items** if a mistake was made, and collect payment.
-   **Payment Tracking:** Supports selecting **CASH**, **UPI**, or **CARD** at checkout.

### 4. Admin History & Corrections

-   **Global History:** Admins have a dedicated view to see every transaction from all countries.
-   **Payment Correction:** If a payment was wrongly recorded (e.g., marked as "CASH" but paid via "UPI"), the Admin can modify the record directly from the history table.

## 🛠️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/chamollamohit/slooze-store
cd slooze-store
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Create a .env file in the root directory with your database credentials:

```
# Connect to your local Postgres or cloud (Neon/Supabase)
DATABASE_URL="postgresql://user:password@localhost:5432/slooze_db"

# Generate a random secret
AUTH_SECRET="your-super-secret-key"
```

### 4. Database Setup

```bash
npx prisma db push
```

### 5. Seed the Database

This script populates the database with the required Users (Avengers) and Restaurants.

```bash
npx prisma db seed
```

### 6. Run the Application

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 🔐 Test Credentials (Seeded Users)

| Name                | Role    | Country | Email               | Password |
| :------------------ | :------ | :------ | :------------------ | :------- |
| **Nick Fury**       | ADMIN   | USA     | `nick@slooze.xyz`   | `pass`   |
| **Captain Marvel**  | MANAGER | INDIA   | `marvel@slooze.xyz` | `pass`   |
| **Captain America** | MANAGER | USA     | `cap@slooze.xyz`    | `pass`   |
| **Thanos**          | MEMBER  | INDIA   | `thanos@slooze.xyz` | `pass`   |
| **Thor**            | MEMBER  | INDIA   | `thor@slooze.xyz`   | `pass`   |
| **Travis**          | MEMBER  | USA     | `travis@slooze.xyz` | `pass`   |
