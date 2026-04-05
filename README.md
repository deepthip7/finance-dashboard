Finance Dashboard

A modern Finance Dashboard built using React + Tailwind CSS to track income, expenses, and balance with interactive charts and admin controls.

Features

 Dashboard Overview
* Summary cards for:
 Income
 Expense
 Balance
 Clean and responsive UI

 Visualizations

* Pie Chart → Income vs Expense breakdown (categorical visualization)
* Line Chart → Expense over time (time-based visualization)

 Transactions

* View all transactions in a table
* Search by category
* Filter by:
  * All
  * Income
  * Expense

 Data Persistence

* Uses local_Storage
* Data remains after page refresh

Dark Mode
* Toggle between Dark / Light mode

 Export Functionality:-
*Export transactions as:
  CSV file
  JSON file

Tech Stack

* React 
* Tailwind CSS
* Recharts (for charts)
* Local_Storage

 Project Structure

src/
│── components/
│   ├── SummaryCards.jsx
│   ├── TransactionTable.jsx
│   ├── Charts.jsx
│   ├── Insights.jsx
│   ├── RoleSwitcher.jsx
│
│── data/
│   └── transactions.js
│
│── App.jsx
│── main.jsx

Getting Started

1.Clone the repository
git clone <your-repo-link>
cd finance_dashboard
2. Install dependencies
 npm install
3. Run the project
npm run dev

How It Works?

* Transactions are stored in **state + local_Storage**
* Charts dynamically update based on transaction data
* Admin actions modify state → UI updates instantly

Optional Enhancements Implemented

✔ Dark Mode
✔ Data persistence (local_Storage)
✔ Export (CSV & JSON)
✔ Role-based UI
✔ Advanced filtering

Future Improvements

* Delete transaction with confirmation
* Category-wise charts
* Backend integration (API)
* Authentication
