# CareerWise Navigator MCP Server Setup

This document explains how to set up and use the Model Context Protocol (MCP) server for CareerWise Navigator.

## What is MCP?

The Model Context Protocol (MCP) is a standard that allows AI assistants like Claude to interact with external tools and resources. Our MCP server provides career guidance functionality that can be used by AI assistants to help users with career decisions.

## 🚀 Quick Start

### 1. Install Dependencies

The MCP SDK is already included in your project. If you need to install additional dependencies:

```bash
npm install
```

### 2. Start the MCP Server

**Option 1: Using npm script**
```bash
npm run mcp:dev
```

**Option 2: Using the startup script**
```bash
# Windows
start-mcp.bat

# Linux/Mac
./start-mcp.sh
```

**Option 3: Direct execution**
```bash
npx tsx src/mcp/server.ts
```

The server will start and listen for MCP protocol messages on stdio.

### 3. Test the Server

```bash
# Run the test script
npx tsx src/mcp/test.ts
```

## 🔧 Configuration

### Claude Desktop Integration

To use this MCP server with Claude Desktop, add the following to your Claude Desktop MCP configuration:

**Location**: `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) or `%APPDATA%\Claude\claude_desktop_config.json` (Windows)

```json
{
  "mcpServers": {
    "careerwise-navigator": {
      "command": "npm",
      "args": ["run", "mcp:dev"],
      "cwd": "/path/to/your/careerwise-navigator/project"
    }
  }
}
```

### Environment Variables

Make sure your Firebase environment variables are set up in `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## 🛠️ Available Tools

### 1. Generate Career Recommendations

**Tool**: `generate_career_recommendations`

Generates personalized career recommendations based on user profile data.

**Input**:
```json
{
  "favoriteSubjects": ["Computer Science", "Mathematics"],
  "hobbies": "Programming, Reading tech blogs",
  "workStyle": "Team",
  "skills": ["JavaScript", "Python", "Problem Solving"]
}
```

**Output**:
```json
[
  {
    "jobTitle": "Software Engineer",
    "fitPercentage": 92,
    "shortDescription": "Perfect fit for your technical skills and team-oriented work style."
  }
]
```

### 2. Generate Learning Roadmap

**Tool**: `generate_learning_roadmap`

Creates a personalized learning roadmap for a specific subject or career.

**Input**:
```json
{
  "favoriteSubject": "Data Science"
}
```

**Output**:
```json
[
  {
    "id": "step-1",
    "title": "Learn Python Fundamentals",
    "description": "Master Python programming basics",
    "completed": false,
    "estimatedTime": "2-3 weeks"
  }
]
```

### 3. Get Career Details

**Tool**: `get_career_details`

Retrieves detailed information about a specific career.

**Input**:
```json
{
  "careerId": "software-engineer"
}
```

### 4. Analyze Skill Gaps

**Tool**: `analyze_skill_gaps`

Analyzes the gap between user skills and career requirements.

**Input**:
```json
{
  "userSkills": ["JavaScript", "React", "Communication"],
  "careerId": "software-engineer"
}
```

**Output**:
```json
{
  "career": "Software Engineer",
  "userSkills": ["JavaScript", "React", "Communication"],
  "careerSkills": ["Programming", "Problem Solving", "Teamwork"],
  "matchingSkills": ["JavaScript"],
  "missingSkills": ["Problem Solving", "Teamwork"],
  "skillMatchPercentage": 33,
  "recommendations": "Focus on developing these skills: Problem Solving, Teamwork"
}
```

## 📚 Available Resources

### 1. Careers Database

**URI**: `careerwise://careers`

Provides a list of all available careers with their details.

### 2. Skills Database

**URI**: `careerwise://skills`

Contains skills information with market demand data.

### 3. Learning Roadmaps

**URI**: `careerwise://roadmaps`

Provides learning roadmaps for different careers.

## 🧪 Testing

### Manual Testing

You can test the MCP server manually by sending JSON-RPC messages:

```bash
# Start the server
npm run mcp:dev

# In another terminal, send a test message
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}' | npm run mcp:dev
```

### Automated Testing

Run the test suite:

```bash
npx tsx src/mcp/test.ts
```

## 🔍 Debugging

### Enable Debug Logging

Set the `DEBUG` environment variable:

```bash
DEBUG=mcp:* npm run mcp:dev
```

### Common Issues

1. **Server won't start**: Check that all dependencies are installed
2. **Firebase errors**: The MCP server uses mock data when Firebase is not configured, so it will work without Firebase setup
3. **Tools not working**: Verify that the AI flows are properly configured
4. **Claude Desktop not connecting**: Check the MCP configuration path

## 🏗️ Architecture

The MCP server integrates with your existing CareerWise Navigator architecture:

```
MCP Server
├── Tools (AI Functions)
│   ├── Career Recommendations (Genkit Flow)
│   ├── Learning Roadmaps (Genkit Flow)
│   ├── Career Details (Firebase Actions)
│   └── Skill Gap Analysis (Custom Logic)
├── Resources (Data Access)
│   ├── Careers Database
│   ├── Skills Database
│   └── Roadmaps Database
└── Integration Layer
    ├── Firebase Actions
    ├── Genkit AI Flows
    └── Type Safety (Zod)
```

## 🚀 Deployment

### Production Build

```bash
npm run mcp:build
```

### Docker Deployment

Create a `Dockerfile` for the MCP server:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist/mcp ./dist/mcp
CMD ["node", "dist/mcp/server.js"]
```

## 📝 Usage Examples

### With Claude Desktop

Once configured, you can ask Claude:

> "Help me find career recommendations based on my interests in computer science and my skills in JavaScript and Python."

Claude will use the MCP tools to:
1. Generate career recommendations
2. Analyze skill gaps
3. Provide learning roadmaps

### With Other AI Assistants

The MCP server follows the standard protocol, so it can be used with any MCP-compatible AI assistant.

## 🤝 Contributing

To add new tools or resources:

1. Define the tool in `src/mcp/server.ts`
2. Add TypeScript types in `src/mcp/types.ts`
3. Update the documentation
4. Add tests

## 📄 License

This MCP server is part of the CareerWise Navigator project and follows the same license terms.
