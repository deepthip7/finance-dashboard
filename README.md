# Finance Dashboard

A fully interactive **Finance Dashboard** built using **React + Tailwind CSS**. This dashboard allows users to **track income, expenses, and balances** with dynamic visualizations and admin controls, making financial management easy, intuitive, and visually engaging. It’s designed to provide actionable insights through clean UI, responsive design, and interactive charts.

---

## Features

### Dashboard Overview

* **Summary Cards:**

  * **Total Income:** Total money received
  * **Total Expense:** Total money spent
  * **Current Balance:** Net balance after expenses
* **Responsive Design:** Works on desktops, tablets, and mobile devices
* **Clean UI:** Minimalistic and easy-to-read layout for fast insights

### Data Visualizations

* **Pie Chart:**

  * Visualizes the **Income vs Expense distribution**
  * Quickly identifies which categories consume the most resources

* **Line Chart:**

  * Tracks **expenses over time**
  * Helps users understand **trends and patterns** in their spending

### Transactions Management

* View all transactions in a **structured, searchable table**
* **Search by category:** Quickly find specific transactions
* **Filter options:** Easily filter transactions by:

  * All
  * Income
  * Expense

### Data Persistence

* Uses **browser localStorage** to store transaction data
* **Data remains after page refresh**, ensuring no loss of records

### Dark Mode

* Toggle between **Light and Dark themes**
* Improves usability for different lighting conditions and user preference

### Export Functionality

* Export transaction data for reporting or backup:

  * **CSV file** for spreadsheets
  * **JSON file** for integration or backups

---
### Screenshots
![Dark mode](https://github.com/user-attachments/assets/db0801cf-736b-47e2-ad3e-8b5bbaafb2ca)

![Dark mode](https://github.com/user-attachments/assets/446b69ec-13ed-4c08-8a94-09f133bfc03c)

![Dark mode](https://github.com/user-attachments/assets/aa74689b-9130-4b58-b3ad-05e746369fbe)

![Add transaction for admin](https://github.com/user-attachments/assets/684440df-1231-4628-b86b-2d36389824dc)

![Light mode](https://github.com/user-attachments/assets/c50e58b2-f6fc-47bb-853b-7fd1a5e7f044)

![Light mode](https://github.com/user-attachments/assets/649be471-fae1-4533-9b54-96fc26eb5182)

![Export CSV](https://github.com/user-attachments/assets/0c328ba0-2f71-43f7-bd42-b6ee4eb1518c)

![CSV sheet](https://github.com/user-attachments/assets/6bc0ff73-c494-4abb-b127-87b931e23515)

![Export JSON](https://github.com/user-attachments/assets/c8416c41-ff47-450f-8452-01865e51ddc6)


## Tech Stack

* **Frontend:** React.js
* **Styling:** Tailwind CSS
* **Charts & Visualization:** Recharts
* **Storage:** Browser localStorage for persistent client-side data

---

## Project Structure

```
finance-dashboard/
│
├── src/
│   ├── components/
│   │   ├── SummaryCards.jsx      # Dashboard summary cards component
│   │   ├── TransactionTable.jsx  # Table to view and manage transactions
│   │   ├── Charts.jsx            # Pie and Line chart visualizations
│   │   ├── Insights.jsx          # Shows key insights from transaction data
│   │   └── RoleSwitcher.jsx      # Role-based UI component
│   │
│   ├── data/
│   │   └── transactions.js       # Sample transaction data
│   │
│   ├── App.jsx                    # Main app component
│   └── main.jsx                   # Entry point
│
├── package.json                  # Project dependencies
└── README.md                     # Project documentation
```

---

## Getting Started

1. **Clone the repository:**

```bash
git clone https://github.com/deepthip7/finance-dashboard.git
cd finance_dashboard
```

2. **Install dependencies:**

```bash
npm install
```

3. **Run the project:**

```bash
npm run dev
```

4. **Open in browser:**

```
http://localhost:5173/
```

---

## How It Works

* Transactions are managed in **React state + localStorage**, ensuring updates are immediate and persistent
* Charts dynamically update when new transactions are added or modified
* Admin actions, like filtering or switching roles, instantly update the UI without page reloads

---

## Optional Enhancements Implemented

* Dark Mode
* Data persistence using **localStorage**
* Export functionality (**CSV & JSON**)
* Role-based UI for admin/user view
* Advanced filtering options for transactions

---

## Future Improvements

* Add **delete transaction functionality** with confirmation
* Category-wise and more detailed charts
* Backend integration for persistent database storage (API)
* User authentication and role management
