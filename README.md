# KapiKart Roasters — MongoDB Data Preparation & Querying (Assignment 1)

**Student:** Hargun Singh  
**Roll No.:** 075076 | **Section:** L  
**Program:** PGDM — Big Data Analytics (Batch 2026–2028), FORE School of Management  
**Database:** `kapikart_db` (MongoDB Atlas / MongoDB Compass / `mongosh`)

---

## Project Overview & Dataset Source
This project covers end-to-end NoSQL data preparation, cleaning, validation, and querying for **KapiKart Roasters**, a specialty coffee retail dataset modeled in MongoDB (`kapikart_db`).

- **Dataset Origin & Licensing:** Synthetic retail dataset curated for academic database management and data-wrangling coursework (open educational use).
- **Objective:** Ingest raw retail records (`products_raw` and `orders_raw`), document all schema and quality transformations into production collections (`products` and `orders`), verify referential integrity and outliers, and execute analytical queries in `mongosh` and MongoDB Compass.

---

## Database Architecture & Raw-to-Clean Summary

| Raw Collection | Clean Collection | Cleaned Count | Key Transformations Applied |
| :--- | :--- | :---: | :--- |
| `products_raw` | `products` | **6 documents** | Standardized `_id` keys, trimmed string whitespace, normalized category casing, cast prices/stock to numeric types, and removed duplicate/malformed entries. |
| `orders_raw` | `orders` | **8 documents** | Cast order quantities and totals to numeric types, standardized timestamps to `ISODate`, validated `product_id` references against `products`, and audited high-value order outliers. |

---

## Data Cleaning & Transformation Log
1. **Data Type Standardization:** Converted string-encoded numeric fields (unit prices, order quantities, and line totals) into numeric types and normalized order dates to valid `ISODate` objects for range querying.
2. **Deduplication & Completeness Filtering:** Removed duplicate and incomplete staging documents during migration from `*_raw` collections while preserving `products_raw` and `orders_raw` for full raw-to-clean auditability.
3. **Referential Integrity & Outlier Verification:** Cross-checked all product references in `orders` against `products` to eliminate orphan records, and verified high-quantity/high-value orders as valid bulk transactions rather than entry errors.

---

## Analytical Queries (`queries.js`)
- **Reconciliation & Quality Audits:** Document count checks comparing `products_raw` vs. `products` (6) and `orders_raw` vs. `orders` (8), plus null/type verification.
- **Product Catalog Filtering:** Querying products by category, price range, and availability using comparison and logical operators.
- **Order & Sales Aggregations:** Computing total revenue, order counts, average order value, and joining `orders` with `products` via `$lookup` to evaluate product-level sales performance.

---

## Repository Contents
- `README.md` — Project overview, dataset metadata, cleaning log summary, and usage guide.
- `Assignment_1_Report_Hargun_Singh_075076.pdf` — Final submission report with data dictionary, transformation log, outlier audit, and Compass/`mongosh` screenshots.
- `queries.js` — Runnable JavaScript queries for validation, filtering, and aggregation on `kapikart_db`.
- `data/` — Exported JSON files (`products_raw.json`, `products.json`, `orders_raw.json`, and `orders.json`).
- `screenshots/` — Execution captures from MongoDB Compass and `mongosh`.

---

## How to Run
1. Open **MongoDB Compass** or **`mongosh`** and connect to your MongoDB cluster.
2. Create the `kapikart_db` database and import the four JSON files from `data/` into their matching collections (`products_raw`, `products`, `orders_raw`, `orders`).
3. Run `use("kapikart_db")` and execute the scripts inside `queries.js`.
4. 
