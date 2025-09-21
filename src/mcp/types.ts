// MCP-specific types for CareerWise Navigator

export interface CareerRecommendationInput {
  favoriteSubjects: string[];
  hobbies: string;
  workStyle: 'Team' | 'Solo';
  skills: string[];
}

export interface CareerRecommendationOutput {
  jobTitle: string;
  fitPercentage: number;
  shortDescription: string;
}

export interface LearningRoadmapInput {
  favoriteSubject: string;
}

export interface SkillGapAnalysis {
  career: string;
  userSkills: string[];
  careerSkills: string[];
  matchingSkills: string[];
  missingSkills: string[];
  skillMatchPercentage: number;
  recommendations: string;
}

export interface CareerResource {
  id: string;
  title: string;
  shortDescription: string;
  canonicalSkills: string[];
  demandIndicator: 'high' | 'medium' | 'low';
}

export interface SkillResource {
  skill: string;
  demand: number;
  category: 'Technical' | 'Soft Skills';
}

export interface RoadmapResource {
  title: string;
  milestones: {
    title: string;
    steps: string[];
  }[];
}

// MCP Tool Schemas
export const MCP_TOOL_SCHEMAS = {
  generate_career_recommendations: {
    name: 'generate_career_recommendations',
    description: 'Generate personalized career recommendations based on user profile',
    inputSchema: {
      type: 'object',
      properties: {
        favoriteSubjects: {
          type: 'array',
          items: { type: 'string' },
          description: 'List of favorite subjects',
        },
        hobbies: {
          type: 'string',
          description: 'User hobbies and interests',
        },
        workStyle: {
          type: 'string',
          enum: ['Team', 'Solo'],
          description: 'Preferred work style',
        },
        skills: {
          type: 'array',
          items: { type: 'string' },
          description: 'List of user skills',
        },
      },
      required: ['favoriteSubjects', 'hobbies', 'workStyle', 'skills'],
    },
  },
  generate_learning_roadmap: {
    name: 'generate_learning_roadmap',
    description: 'Generate a personalized learning roadmap for a specific subject or career',
    inputSchema: {
      type: 'object',
      properties: {
        favoriteSubject: {
          type: 'string',
          description: 'The subject or career to create a roadmap for',
        },
      },
      required: ['favoriteSubject'],
    },
  },
  get_career_details: {
    name: 'get_career_details',
    description: 'Get detailed information about a specific career',
    inputSchema: {
      type: 'object',
      properties: {
        careerId: {
          type: 'string',
          description: 'The ID of the career to retrieve',
        },
      },
      required: ['careerId'],
    },
  },
  analyze_skill_gaps: {
    name: 'analyze_skill_gaps',
    description: 'Analyze skill gaps between user profile and career requirements',
    inputSchema: {
      type: 'object',
      properties: {
        userSkills: {
          type: 'array',
          items: { type: 'string' },
          description: 'List of user skills',
        },
        careerId: {
          type: 'string',
          description: 'The career ID to compare against',
        },
      },
      required: ['userSkills', 'careerId'],
    },
  },
} as const;

// MCP Resource URIs
export const MCP_RESOURCE_URIS = {
  CAREERS: 'careerwise://careers',
  SKILLS: 'careerwise://skills',
  ROADMAPS: 'careerwise://roadmaps',
} as const;

export type MCPResourceURI = typeof MCP_RESOURCE_URIS[keyof typeof MCP_RESOURCE_URIS];
