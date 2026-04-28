<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/b2de813f-6e2b-40b5-8537-37dc999aade4

## Run Locally

**Prerequisites:** Node.js, MySQL, MySQL Workbench

1. Install dependencies:
   `npm install`
2. Copy `.env.example` to `.env.local` and set your MySQL credentials.
3. Run the app:
   `npm run dev`
4. The server will create the `bharat_heritage` database and tables automatically on startup.
5. If you want to create or inspect the schema manually in MySQL Workbench, open [mysql-schema.sql](/c:/Users/karth/OneDrive/Documents/group%2013/mysql-schema.sql).
6. View website entries in MySQL Workbench under the `users`, `comments`, and `sessions` tables.
