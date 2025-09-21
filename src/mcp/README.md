# CareerWise Navigator MCP Server

This MCP (Model Context Protocol) server provides AI tools and resources for the CareerWise Navigator application, allowing AI assistants to interact with career guidance functionality.

## Features

### Tools

1. **generate_career_recommendations**
   - Generates personalized career recommendations based on user profile
   - Input: favoriteSubjects, hobbies, workStyle, skills
   - Output: Array of career recommendations with fit percentages

2. **generate_learning_roadmap**
   - Creates personalized learning roadmaps for specific subjects or careers
   - Input: favoriteSubject
   - Output: Structured learning roadmap with steps and milestones

3. **get_career_details**
   - Retrieves detailed information about a specific career
   - Input: careerId
   - Output: Complete career information including skills and roadmaps

4. **analyze_skill_gaps**
   - Analyzes skill gaps between user profile and career requirements
   - Input: userSkills, careerId
   - Output: Skill analysis with matching/missing skills and recommendations

### Resources

1. **careerwise://careers**
   - List of all available careers in the system
   - JSON format with career details and skill requirements

2. **careerwise://skills**
   - Skills database with market demand information
   - Categorized by technical and soft skills

3. **careerwise://roadmaps**
   - Collection of learning roadmaps for different careers
   - Structured learning paths with milestones and steps

## Usage

### Development

```bash
# Start the MCP server in development mode
npm run mcp:dev
```

### Integration with Claude Desktop

Add this configuration to your Claude Desktop MCP settings:

```json
{
  "mcpServers": {
    "careerwise-navigator": {
      "command": "npm",
      "args": ["run", "mcp:dev"],
      "cwd": "/path/to/your/project"
    }
  }
}
```

### Example Tool Calls

```typescript
// Generate career recommendations
{
  "name": "generate_career_recommendations",
  "arguments": {
    "favoriteSubjects": ["Computer Science", "Mathematics"],
    "hobbies": "Programming, Reading tech blogs",
    "workStyle": "Team",
    "skills": ["JavaScript", "Python", "Problem Solving"]
  }
}

// Analyze skill gaps
{
  "name": "analyze_skill_gaps",
  "arguments": {
    "userSkills": ["JavaScript", "React", "Communication"],
    "careerId": "software-engineer"
  }
}
```

## Architecture

The MCP server integrates with:
- **AI Flows**: Uses existing Genkit flows for career recommendations and roadmap generation
- **Firebase**: Leverages existing database actions for data retrieval
- **Type Safety**: Full TypeScript support with Zod validation

## Error Handling

The server includes comprehensive error handling:
- Input validation using Zod schemas
- Graceful error responses with descriptive messages
- Proper error propagation from underlying services

## Development Notes

- The server runs on stdio transport for MCP communication
- All tools are stateless and can be called independently
- Resources provide read-only access to career and skills data
- Integration with existing Next.js application architecture
