# **App Name**: CareerWise Navigator

## Core Features:

- Anonymous Authentication: Automatically sign in the user anonymously using Firebase Auth on app load to track user data without requiring manual login.
- Multi-Step Profile Builder: A profile form (multi-step React component) to collect user's preferences: Favorite Subjects, Hobbies, Work Style, Skills.
- Profile Data Persistence: Save and retrieve the user profile data in Firestore under `users/{uid}/profile`.
- Career Recommendation Engine: Generate a set of relevant job categories and a "fit score" based on user profile. Refine future job category selections based on career path interests and the information in the dashboard. This is accomplished via LLM tool.
- Interactive Skills Radar: Show a radar chart comparing user's skills from their profile against general market demands and specific skill requirements for various job sectors using Recharts.
- Personalized Learning Roadmap: Create an interactive roadmap with actionable steps (courses, projects, community) that users can track their progress with.
- Progress Tracking and Persistence: Save and display the user's progress for each step on the roadmap using Firestore, specifically under `users/{uid}/roadmap`.

## Style Guidelines:

- Primary color: Deep sky blue (#3498db) to evoke a sense of guidance and aspiration in career development.
- Background color: Light gray (#ecf0f1) to provide a clean and neutral base.
- Accent color: Orange (#e67e22) to highlight important actions and calls to action.
- Body and headline font: 'Inter', a grotesque-style sans-serif known for its modern and neutral look.
- Use clear and modern icons from a set like FontAwesome to represent actions, concepts, and navigation items. Use brand-expressive icons sparingly.
- Implement a grid layout with Tailwind CSS to organize content in a visually appealing and responsive manner, utilizing rounded corners for a modern feel.
- Apply subtle animations for transitions, button presses, and data loading to enhance user engagement and provide feedback. Make sure animations are related to UI.