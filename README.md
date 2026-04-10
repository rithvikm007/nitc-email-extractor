# Google Workspace Email Extractor

A Google Apps Script utility designed to bypass prefix-matching limitations in the Google Workspace Directory. It fetches the entire organizational directory and performs a local substring search to find full email addresses from a list of student ID numbers (e.g., extracting `name_b231114cs@nitc.ac.in` from just `b231114cs`).

## 🛠️ Setup Instructions

1. Go to [Google Apps Script](https://script.google.com/) and create a **New Project**.
2. **Enable the People API:**
   - On the left sidebar, click the **+** next to **Services**.
   - Scroll down, select **People API**, and click **Add**.
3. Copy the contents of `extractEmails.js` and paste it into your Apps Script editor, replacing the default `myFunction()`.

## 🏃‍♂️ Running the Script

1. Open the script editor.
2. Locate the `rawExcelList` variable at the top of the file.
3. Paste your column of IDs directly from Excel or Sheets between the backticks (\` \`).
   ```javascript
   const rawExcelList = `
   B24XXXXCS
   B23XXXXCS
   B25XXXXME
   `;
