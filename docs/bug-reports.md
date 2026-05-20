# Bug Reports (Defect Log)

**Instructions:** If the app behaves differently than the requirements, log it here.

| Bug ID | Title | Severity | Status |
|:---|:---|:---|:---|
| **BUG-01** | System accepts empty item names | High | Open |
| **BUG-02** | [Your New Bug Here] | | |

---

### Bug Detail: BUG-01
* **Description:** The user can add a grocery item even if the name field is blank.
* **Steps to Reproduce:**
  1. Open the app at `http://localhost:3000`.
  2. Leave the **Item Name** field empty.
  3. Enter "10" in the **Quantity** field.
  4. Click the **Add Item** button.
* **Actual Result:** A row with a blank name is added to the list.
* **Expected Result:** The app should show an error message and NOT add the row.