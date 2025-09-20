# CareerWise Navigator

This is a Next.js project for CareerWise Navigator, a website that helps students explore careers, analyze skill gaps, and follow learning roadmaps.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

## Firebase Setup

This project uses Firebase for authentication and database. Make sure you have a Firebase project set up and the configuration is present in your environment variables.

Create a `.env.local` file in the root of your project and add the following environment variables:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## How to Deploy (Publish) Your App

This project is configured for **Firebase App Hosting**. Follow these steps in your terminal to make your website live.

### Step 1: Install Firebase Tools

If you don't have it installed, run this command once:
```bash
npm install -g firebase-tools
```

### Step 2: Login to Firebase

Log in to your Firebase account from your terminal:
```bash
firebase login
```

### Step 3: Initialize Firebase in Your Project

If you haven't done this before, run this command and follow the prompts.
- Select your existing Firebase project when asked.
- When it asks "What do you want to use as your public directory?", just press Enter to accept the default.
- Choose **No** when asked to configure as a single-page app.

```bash
firebase init
```

### Step 4: Deploy Your App

This is the final command to publish your application.
```bash
firebase deploy
```

After it's finished, the terminal will give you a URL where you can see your live website!
