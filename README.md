
# 📊 StratSync – Inventory Analytics Dashboard

StratSync is a modern SaaS-based **Inventory Analytics Dashboard** designed to help businesses track, analyze, and optimize inventory operations in real-time.

This project replicates a **high-end enterprise dashboard UI** with advanced insights like stock health, demand gaps, supplier performance, and actionable inventory decisions.

---

## 🚀 Features

### 📌 1. Sidebar Navigation

* Clean dark-themed sidebar
* Modules:

  * Summary
  * Inventory Report (Active)
  * Customer Report
  * Supplier Report
  * Brand Report

---

### 📊 2. KPI Overview Cards

Quick snapshot of inventory metrics:

* Total Inventory
* Stock in Hand (SiH)
* Consignments (COW)
* Pending Sales Orders (PSO)
* Pending Purchase Orders (PPO)
* Net Inventory

---

### 🚨 3. Critical Alerts

* Highlights SKUs that need immediate restocking
* Displays:

  * SKU
  * Stock levels
  * Net Inventory
  * True Availability

---

### 🟡 4. To Cover / Buy Analysis

* Identifies how much inventory needs to be purchased
* Bucket-based demand:

  * 0–30 days (Critical)
  * 30–60 days (Warning)

Includes:

* SKU breakdown
* Demand vs supply gap
* Pending sales orders

---

### 🎛 5. Smart Filters

* Filter by:

  * Brand (Dior, Bulgari, Hugo Boss)
  * Size (30ml, 50ml, 100ml)
  * Status (Green, Amber, Red)

---

### 📋 6. Inventory Table

Detailed SKU-level insights:

* Stock in Hand (SiH)
* Consignments (COW)
* Sales Orders (PSO)
* Net Inventory
* Stock Age
* Source Score (color-coded)

---

### ⚙️ 7. Actions Menu

Each SKU supports actions:

* Push to Customers
* Create Clearance Offer
* Reorder from Supplier
* Flag for Review

---

### 🔽 8. Expandable SKU Details

Click any row to view:

#### 📦 Stock Breakdown

* Warehouse Units
* PSO Units
* SiH
* COW
* PO Pipeline

#### 💰 Cost Distribution

* Cost tiers based on units

#### 📍 Warehouse Breakdown

* Inventory per warehouse
* Avg stock age

#### 🏭 Supplier Insights

* Reliability score
* Shipment time
* Cost trends

#### 👥 Key Customers

* Top buyers
* Revenue contribution

---

## 🎨 Design System

| Element       | Value          |
| ------------- | -------------- |
| Font          | Inter / SF Pro |
| Border Radius | 10–12px        |
| Primary Color | #2563EB        |
| Background    | #F8FAFC        |
| Danger        | #EF4444        |
| Warning       | #F59E0B        |
| Success       | #22C55E        |

---

## ⚡ Tech Stack

* React.js
* Tailwind CSS
* Component-based architecture
* Lovable AI (UI generation)

---

## 📁 Project Structure

```
/components
  ├── Sidebar
  ├── Header
  ├── KPI_Cards
  ├── AlertSection
  ├── ToCoverTable
  ├── Filters
  ├── InventoryTable
  ├── ExpandableRow
  ├── ActionMenu

/pages
  ├── InventoryDashboard.jsx

/utils
  ├── helpers.js
```

---

## 🧠 Key Concepts Used

* Inventory Optimization
* Demand Forecasting (short-term buckets)
* Supply vs Demand Gap Analysis
* SKU-level decision making
* Warehouse distribution insights

---

## 🛠 Setup Instructions

```bash
# Clone the repo
git clone https://github.com/your-username/stratsync-dashboard.git

# Go to project folder
cd stratsync-dashboard

# Install dependencies
npm install

# Run project
npm run dev
```

---

## 📌 Future Improvements

* AI-based demand prediction
* Automated reorder suggestions
* Real-time API integration
* Multi-warehouse sync
* Export to Excel / PDF

---

## 🤝 Contribution

Feel free to fork and improve the project. PRs are welcome!

---

## 📄 License

MIT License

---

## 💡 Author

Built by Rohit Choukiker 🚀
