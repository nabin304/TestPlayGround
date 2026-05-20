# Requirements: Berlin Grocery Tracker (v1.0)

## 1. Functional Overview
The application allows users to manage a single shopping list. Users should be able to add items with a specific quantity and remove them once purchased.

## 2. User Interface (UI) Requirements
* **Input Fields:** There must be a text input for "Item Name" and a number input for "Quantity".
* **Action Button:** An "Add Item" button must be present.
* **Display Table:** All items must be displayed in a table with three columns: **Item Name**, **Quantity**, and **Action** (Delete).

## 3. Business Rules
| ID | Rule Description |
|:---|:---|
| **R1** | **Successful Addition:** When a name and quantity are entered, clicking "Add" must display the item in the table. |
| **R2** | **Field Reset:** After adding an item, the input fields must be cleared. |
| **R3** | **Deletion:** Clicking the "Delete" button must remove that specific row immediately. |
| **R4** | **Data Persistence:** The list must remain visible if the browser page is refreshed (unless server restarts). |

## 4. Technical Constraints
* Must run on `http://localhost:3000`.
* Backend: Node.js / Express.