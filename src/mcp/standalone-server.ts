#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
  Tool,
  Resource,
} from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

// Standalone MCP Server for CareerWise Navigator (No Firebase dependency)
class CareerWiseStandaloneMCPServer {
  private server: Server;

  constructor() {
    this.server = new Server(
      {
        name: 'careerwise-navigator-standalone',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
          resources: {},
        },
      }
    );

    this.setupToolHandlers();
    this.setupResourceHandlers();
  }

  private setupToolHandlers() {
    // List available tools
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: [
          {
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
          {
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
          {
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
          {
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
        ] as Tool[],
      };
    });

    // Handle tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case 'generate_career_recommendations': {
            const input = z.object({
              favoriteSubjects: z.array(z.string()),
              hobbies: z.string(),
              workStyle: z.enum(['Team', 'Solo']),
              skills: z.array(z.string()),
            }).parse(args);

            // Generate recommendations based on input
            const recommendations = this.generateCareerRecommendations(input);
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify(recommendations, null, 2),
                },
              ],
            };
          }

          case 'generate_learning_roadmap': {
            const input = z.object({
              favoriteSubject: z.string(),
            }).parse(args);

            const roadmap = this.generateLearningRoadmap(input.favoriteSubject);
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify(roadmap, null, 2),
                },
              ],
            };
          }

          case 'get_career_details': {
            const input = z.object({
              careerId: z.string(),
            }).parse(args);

            const career = this.getCareer(input.careerId);
            return {
              content: [
                {
                  type: 'text',
                  text: career ? JSON.stringify(career, null, 2) : 'Career not found',
                },
              ],
            };
          }

          case 'analyze_skill_gaps': {
            const input = z.object({
              userSkills: z.array(z.string()),
              careerId: z.string(),
            }).parse(args);

            const analysis = this.analyzeSkillGaps(input.userSkills, input.careerId);
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify(analysis, null, 2),
                },
              ],
            };
          }

          default:
            throw new Error(`Unknown tool: ${name}`);
        }
      } catch (error) {
        return {
          content: [
            {
              type: 'text',
              text: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
            },
          ],
          isError: true,
        };
      }
    });
  }

  private setupResourceHandlers() {
    // List available resources
    this.server.setRequestHandler(ListResourcesRequestSchema, async () => {
      return {
        resources: [
          {
            uri: 'careerwise://careers',
            name: 'Available Careers',
            description: 'List of all available careers in the system',
            mimeType: 'application/json',
          },
          {
            uri: 'careerwise://skills',
            name: 'Skills Database',
            description: 'Database of skills and their market demand',
            mimeType: 'application/json',
          },
          {
            uri: 'careerwise://roadmaps',
            name: 'Learning Roadmaps',
            description: 'Collection of learning roadmaps for different careers',
            mimeType: 'application/json',
          },
        ] as Resource[],
      };
    });

    // Handle resource reads
    this.server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
      const { uri } = request.params;

      try {
        switch (uri) {
          case 'careerwise://careers': {
            const careers = this.getAllCareers();
            return {
              contents: [
                {
                  uri,
                  mimeType: 'application/json',
                  text: JSON.stringify(careers, null, 2),
                },
              ],
            };
          }

          case 'careerwise://skills': {
            const skills = this.getSkillsDatabase();
            return {
              contents: [
                {
                  uri,
                  mimeType: 'application/json',
                  text: JSON.stringify(skills, null, 2),
                },
              ],
            };
          }

          case 'careerwise://roadmaps': {
            const roadmaps = this.getRoadmapsDatabase();
            return {
              contents: [
                {
                  uri,
                  mimeType: 'application/json',
                  text: JSON.stringify(roadmaps, null, 2),
                },
              ],
            };
          }

          default:
            throw new Error(`Unknown resource: ${uri}`);
        }
      } catch (error) {
        return {
          contents: [
            {
              uri,
              mimeType: 'text/plain',
              text: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
            },
          ],
        };
      }
    });
  }

  // Standalone implementations (no external dependencies)
  private generateCareerRecommendations(input: {
    favoriteSubjects: string[];
    hobbies: string;
    workStyle: 'Team' | 'Solo';
    skills: string[];
  }) {
    const { favoriteSubjects, hobbies, workStyle, skills } = input;
    
    // Simple recommendation logic based on inputs
    const recommendations = [];
    
    // Check for technical subjects
    const hasTechnicalSubjects = favoriteSubjects.some(subject => 
      ['Computer Science', 'Mathematics', 'Engineering', 'Physics'].includes(subject)
    );
    
    const hasTechnicalSkills = skills.some(skill => 
      ['Programming', 'JavaScript', 'Python', 'Java', 'C++', 'SQL'].includes(skill)
    );

    if (hasTechnicalSubjects || hasTechnicalSkills) {
      recommendations.push({
        jobTitle: 'Software Engineer',
        fitPercentage: Math.min(95, 70 + (hasTechnicalSkills ? 20 : 0) + (workStyle === 'Team' ? 5 : 0)),
        shortDescription: 'Great fit for your technical background and problem-solving skills.',
      });

      if (skills.includes('Data Analysis') || favoriteSubjects.includes('Statistics')) {
        recommendations.push({
          jobTitle: 'Data Scientist',
          fitPercentage: Math.min(95, 75 + (hasTechnicalSkills ? 15 : 0)),
          shortDescription: 'Perfect for combining technical skills with analytical thinking.',
        });
      }
    }

    // Check for business/communication skills
    const hasBusinessSkills = skills.some(skill => 
      ['Communication', 'Leadership', 'Project Management', 'Marketing'].includes(skill)
    );

    if (hasBusinessSkills || workStyle === 'Team') {
      recommendations.push({
        jobTitle: 'Product Manager',
        fitPercentage: Math.min(95, 70 + (hasBusinessSkills ? 20 : 0) + (workStyle === 'Team' ? 10 : 0)),
        shortDescription: 'Excellent match for your leadership and communication abilities.',
      });
    }

    // Check for creative interests
    if (hobbies.toLowerCase().includes('design') || hobbies.toLowerCase().includes('art')) {
      recommendations.push({
        jobTitle: 'UX/UI Designer',
        fitPercentage: Math.min(95, 75 + (hasTechnicalSkills ? 10 : 0)),
        shortDescription: 'Great combination of creativity and technical understanding.',
      });
    }

    // Default recommendation if no specific matches
    if (recommendations.length === 0) {
      recommendations.push({
        jobTitle: 'Business Analyst',
        fitPercentage: 75,
        shortDescription: 'Good general fit for analytical thinking and problem-solving.',
      });
    }

    return recommendations.slice(0, 4); // Return top 4 recommendations
  }

  private generateLearningRoadmap(subject: string) {
    const roadmaps: Record<string, any[]> = {
      'Software Engineering': [
        {
          id: 'fundamentals',
          title: 'Learn Programming Fundamentals',
          description: 'Master the basics of programming with Python or JavaScript',
          completed: false,
          estimatedTime: '2-3 months',
          difficulty: 'Easy',
          skillTags: ['Programming', 'Problem Solving'],
        },
        {
          id: 'data-structures',
          title: 'Data Structures and Algorithms',
          description: 'Learn essential data structures and algorithmic thinking',
          completed: false,
          estimatedTime: '3-4 months',
          difficulty: 'Medium',
          skillTags: ['Algorithms', 'Problem Solving'],
        },
        {
          id: 'web-development',
          title: 'Web Development',
          description: 'Build web applications using modern frameworks',
          completed: false,
          estimatedTime: '4-6 months',
          difficulty: 'Medium',
          skillTags: ['Web Development', 'JavaScript', 'React'],
        },
        {
          id: 'projects',
          title: 'Build Real Projects',
          description: 'Create portfolio projects to showcase your skills',
          completed: false,
          estimatedTime: '2-3 months',
          difficulty: 'Hard',
          skillTags: ['Project Management', 'Full-Stack Development'],
        },
      ],
      'Data Science': [
        {
          id: 'python-basics',
          title: 'Python Programming',
          description: 'Learn Python fundamentals and data manipulation',
          completed: false,
          estimatedTime: '2-3 months',
          difficulty: 'Easy',
          skillTags: ['Python', 'Programming'],
        },
        {
          id: 'statistics',
          title: 'Statistics and Mathematics',
          description: 'Master statistical concepts and mathematical foundations',
          completed: false,
          estimatedTime: '3-4 months',
          difficulty: 'Medium',
          skillTags: ['Statistics', 'Mathematics'],
        },
        {
          id: 'machine-learning',
          title: 'Machine Learning',
          description: 'Learn ML algorithms and model building',
          completed: false,
          estimatedTime: '4-6 months',
          difficulty: 'Hard',
          skillTags: ['Machine Learning', 'AI'],
        },
        {
          id: 'data-visualization',
          title: 'Data Visualization',
          description: 'Create compelling visualizations and dashboards',
          completed: false,
          estimatedTime: '2-3 months',
          difficulty: 'Medium',
          skillTags: ['Data Visualization', 'Storytelling'],
        },
      ],
    };

    return roadmaps[subject] || [
      {
        id: 'general-learning',
        title: `Learn ${subject} Fundamentals`,
        description: `Start with the basics of ${subject}`,
        completed: false,
        estimatedTime: '3-6 months',
        difficulty: 'Medium',
        skillTags: ['Learning', 'Fundamentals'],
      },
    ];
  }

  private getCareer(careerId: string) {
    const careers: Record<string, any> = {
      'software-engineer': {
        id: 'software-engineer',
        title: 'Software Engineer',
        shortDescription: 'Design and develop software applications',
        canonicalSkills: ['Programming', 'Problem Solving', 'Teamwork', 'Communication', 'JavaScript', 'Python'],
        demandIndicator: 'high',
      },
      'data-scientist': {
        id: 'data-scientist',
        title: 'Data Scientist',
        shortDescription: 'Analyze data to extract insights and build predictive models',
        canonicalSkills: ['Statistics', 'Programming', 'Machine Learning', 'Data Analysis', 'Python', 'SQL'],
        demandIndicator: 'high',
      },
      'product-manager': {
        id: 'product-manager',
        title: 'Product Manager',
        shortDescription: 'Lead product development and strategy',
        canonicalSkills: ['Leadership', 'Communication', 'Strategic Thinking', 'Market Analysis', 'Project Management'],
        demandIndicator: 'medium',
      },
      'ux-designer': {
        id: 'ux-designer',
        title: 'UX/UI Designer',
        shortDescription: 'Design user experiences and interfaces',
        canonicalSkills: ['Design', 'User Research', 'Prototyping', 'Communication', 'Creativity'],
        demandIndicator: 'high',
      },
    };
    
    return careers[careerId] || null;
  }

  private analyzeSkillGaps(userSkills: string[], careerId: string) {
    const career = this.getCareer(careerId);
    if (!career) {
      return {
        error: 'Career not found',
        career: careerId,
      };
    }

    const careerSkills = career.canonicalSkills || [];
    const userSkillsSet = new Set(userSkills.map(s => s.toLowerCase()));
    const careerSkillsSet = new Set(careerSkills.map(s => s.toLowerCase()));
    
    const missingSkills = careerSkills.filter(skill => 
      !userSkillsSet.has(skill.toLowerCase())
    );
    const matchingSkills = userSkills.filter(skill => 
      careerSkillsSet.has(skill.toLowerCase())
    );

    const analysis = {
      career: career.title,
      userSkills,
      careerSkills,
      matchingSkills,
      missingSkills,
      skillMatchPercentage: Math.round((matchingSkills.length / careerSkills.length) * 100),
      recommendations: missingSkills.length > 0 
        ? `Focus on developing these skills: ${missingSkills.join(', ')}`
        : 'Great job! You have most of the required skills for this career.',
    };

    return analysis;
  }

  private getAllCareers() {
    return [
      {
        id: 'software-engineer',
        title: 'Software Engineer',
        shortDescription: 'Design and develop software applications',
        canonicalSkills: ['Programming', 'Problem Solving', 'Teamwork', 'Communication'],
        demandIndicator: 'high',
      },
      {
        id: 'data-scientist',
        title: 'Data Scientist',
        shortDescription: 'Analyze data to extract insights and build predictive models',
        canonicalSkills: ['Statistics', 'Programming', 'Machine Learning', 'Data Analysis'],
        demandIndicator: 'high',
      },
      {
        id: 'product-manager',
        title: 'Product Manager',
        shortDescription: 'Lead product development and strategy',
        canonicalSkills: ['Leadership', 'Communication', 'Strategic Thinking', 'Market Analysis'],
        demandIndicator: 'medium',
      },
    ];
  }

  private getSkillsDatabase() {
    return {
      technical: [
        { skill: 'Programming', demand: 95, category: 'Technical' },
        { skill: 'Data Analysis', demand: 88, category: 'Technical' },
        { skill: 'Machine Learning', demand: 82, category: 'Technical' },
        { skill: 'Cloud Computing', demand: 85, category: 'Technical' },
        { skill: 'JavaScript', demand: 90, category: 'Technical' },
        { skill: 'Python', demand: 88, category: 'Technical' },
      ],
      soft: [
        { skill: 'Communication', demand: 92, category: 'Soft Skills' },
        { skill: 'Leadership', demand: 78, category: 'Soft Skills' },
        { skill: 'Problem Solving', demand: 90, category: 'Soft Skills' },
        { skill: 'Teamwork', demand: 85, category: 'Soft Skills' },
      ],
    };
  }

  private getRoadmapsDatabase() {
    return {
      'software-engineer': {
        title: 'Software Engineer Learning Path',
        milestones: [
          {
            title: 'Foundation',
            steps: [
              'Learn a programming language (Python, JavaScript, or Java)',
              'Understand basic algorithms and data structures',
              'Learn version control with Git',
            ],
          },
          {
            title: 'Development',
            steps: [
              'Build your first project',
              'Learn about databases and APIs',
              'Understand software development lifecycle',
            ],
          },
        ],
      },
    };
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('CareerWise Navigator Standalone MCP Server running on stdio');
  }
}

// Start the server
const server = new CareerWiseStandaloneMCPServer();
server.run().catch(console.error);
