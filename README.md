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

## Deployment

To deploy this project to Firebase Hosting, follow these steps:

1.  Build the application for production:
    ```bash
    npm run build
    ```

2.  Deploy to Firebase:
    ```bash
    firebase deploy
    ```

Note: This project is configured with `apphosting.yaml` which is for Firebase App Hosting. The command `firebase deploy` is for the classic Firebase Hosting. Ensure your Firebase project is set up for the correct hosting service.
