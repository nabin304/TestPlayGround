# Project Tasks: Berlin Grocery Tracker

### 📝 Task 1: Manual Testing (The Foundation)
*Goal: Find the bugs before we write any code.*

- [ ] **1.1 Read Requirements:** Understand how the app *should* work by reading [requirements.md](requirements.md).
- [ ] **1.2 Create Test Cases:** Open [test-cases.md](test-cases.md) and write 6 scenarios (e.g., "Add an item", "Add with zero quantity", "Delete an item").
- [ ] **1.3 Manual Audit:** Open the app in your browser and try to follow your test cases.
- [ ] **1.4 Bug Reporting:** If the app does something wrong, write it down in [bug-reports.md](bug-reports.md).

---

### 🤖 Task 2: Automation (Playwright)
*Goal: Make the computer do the testing for you.*

>Once manual sign-off is complete, begin scripting in the /tests directory.

- [ ] **2.1 Installation:** Install Playwright in the root folder.
- [ ] **2.2 First Script:** Write a test that opens the browser and checks the page title.
- [ ] **2.3 Automate "Add":** Write a script that types "Apple", clicks "Add", and checks if it appears in the table.
- [ ] **2.4 Automate "Delete":** Write a script that adds an item and then clicks the delete button.