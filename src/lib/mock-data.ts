
import type { Career, RoadmapMilestone } from './types';

const softwareEngineerRoadmap: RoadmapMilestone[] = [
  {
    id: 'phase1',
    title: 'Phase 1: Foundations',
    steps: [
      { id: 'swe-1', title: 'Master a Programming Language', description: 'Deeply learn Python or JavaScript, focusing on syntax, control flow, and core libraries.', estimatedTime: '4 weeks', difficulty: 'Medium', skillTags: ['Coding', 'Python/JS'], completed: false },
      { id: 'swe-2', title: 'Learn Data Structures & Algorithms', description: 'Study arrays, linked lists, trees, and sorting algorithms. Practice on platforms like LeetCode.', estimatedTime: '6 weeks', difficulty: 'Hard', skillTags: ['Problem Solving', 'Algorithms'], completed: false },
      { id: 'swe-3', title: 'Understand Version Control with Git', description: 'Learn how to use Git for source code management. Practice branching, merging, and pull requests.', estimatedTime: '1 week', difficulty: 'Easy', skillTags: ['Git', 'Collaboration'], completed: false },
    ],
  },
  {
    id: 'phase2',
    title: 'Phase 2: Building & Deploying',
    steps: [
      { id: 'swe-4', title: 'Build a Full-Stack Project', description: 'Create a web app with a front-end (React) and a back-end (Node.js/Express) that solves a real-world problem.', estimatedTime: '8 weeks', difficulty: 'Hard', skillTags: ['React', 'Node.js', 'Full-Stack'], completed: false },
      { id: 'swe-5', title: 'Learn About Databases', description: 'Understand the difference between SQL and NoSQL databases. Implement one in your project.', estimatedTime: '3 weeks', difficulty: 'Medium', skillTags: ['SQL', 'NoSQL', 'Databases'], completed: false },
      { id: 'swe-6', title: 'Deploy Your Application', description: 'Learn to deploy your application to a cloud provider like Vercel, Netlify, or AWS.', estimatedTime: '1 week', difficulty: 'Medium', skillTags: ['Deployment', 'CI/CD'], completed: false },
    ],
  },
  {
    id: 'phase3',
    title: 'Phase 3: Advanced Skills',
    steps: [
        { id: 'swe-7', title: 'Explore Software Architecture', description: 'Learn about design patterns, microservices, and system design principles.', estimatedTime: '4 weeks', difficulty: 'Hard', skillTags: ['System Design', 'Architecture'], completed: false },
        { id: 'swe-8', title: 'Contribute to Open Source', description: 'Find a project you are passionate about and contribute. It is great for experience and your resume.', estimatedTime: 'Ongoing', difficulty: 'Medium', skillTags: ['Collaboration', 'Open Source'], completed: false },
    ]
  }
];

const uiUxDesignerRoadmap: RoadmapMilestone[] = [
  {
    id: 'uiux-phase1',
    title: 'Phase 1: Understanding the Core Principles',
    steps: [
      { id: 'uiux-1', title: 'Learn UI/UX Fundamentals', description: 'Study core concepts like user-centered design, color theory, typography, and layout.', estimatedTime: '3 weeks', difficulty: 'Easy', skillTags: ['UI', 'UX', 'Design Theory'], completed: false },
      { id: 'uiux-2', title: 'Master a Design Tool', description: 'Become proficient in Figma, Sketch, or Adobe XD. Focus on creating wireframes, mockups, and prototypes.', estimatedTime: '4 weeks', difficulty: 'Medium', skillTags: ['Figma', 'Prototyping'], completed: false },
      { id: 'uiux-3', title: 'Conduct User Research', description: 'Learn how to create user personas, conduct surveys, and perform user interviews to understand user needs.', estimatedTime: '3 weeks', difficulty: 'Medium', skillTags: ['User Research', 'Empathy'], completed: false },
    ],
  },
  {
    id: 'uiux-phase2',
    title: 'Phase 2: Designing & Prototyping',
    steps: [
      { id: 'uiux-4', title: 'Design Your First Mobile App', description: 'Create a complete design for a simple mobile app, from initial wireframes to high-fidelity mockups.', estimatedTime: '6 weeks', difficulty: 'Hard', skillTags: ['Mobile Design', 'Portfolio'], completed: false },
      { id: 'uiux-5', title: 'Build an Interactive Prototype', description: 'Turn your designs into a clickable prototype using Figma or a similar tool to simulate user flows.', estimatedTime: '2 weeks', difficulty: 'Medium', skillTags: ['Prototyping', 'Interaction Design'], completed: false },
      { id: 'uiux-6', title: 'Learn about Design Systems', description: 'Understand how to create and use a design system to maintain consistency across a product.', estimatedTime: '3 weeks', difficulty: 'Medium', skillTags: ['Design Systems', 'UI Patterns'], completed: false },
    ],
  },
  {
    id: 'uiux-phase3',
    title: 'Phase 3: Testing & Portfolio',
    steps: [
        { id: 'uiux-7', title: 'Conduct Usability Testing', description: 'Test your prototype with real users to gather feedback and identify areas for improvement.', estimatedTime: '2 weeks', difficulty: 'Medium', skillTags: ['Usability Testing', 'Feedback'], completed: false },
        { id: 'uiux-8', title: 'Build Your Portfolio Website', description: 'Showcase your best work. Create detailed case studies that explain your design process.', estimatedTime: '4 weeks', difficulty: 'Medium', skillTags: ['Portfolio', 'Storytelling'], completed: false },
    ]
  }
];


const mockCareers: Career[] = [
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    shortDescription: 'Designs, develops, and maintains software applications.',
    canonicalSkills: ['Coding', 'Problem Solving', 'Communication'],
    demandIndicator: 'high',
    sampleRoadmap: softwareEngineerRoadmap,
    simulation: {
      slides: [
        {
          id: 's1',
          text: 'You discover a critical bug in production an hour before a major holiday weekend. Your team lead is unreachable. What do you do first?',
          options: [
            { id: 'o1a', text: 'Try to fix it immediately, even if it means working late.', weights: { technical: 2, leadership: 1 } },
            { id: 'o1b', text: 'Document the bug thoroughly and create a ticket for after the weekend.', weights: { communication: 1 } },
            { id: 'o1c', text: 'Attempt a quick rollback to the previous stable version.', weights: { technical: 1, leadership: 1 } },
          ],
        },
        {
          id: 's2',
          text: 'A junior developer on your team is struggling with a task and is afraid to ask for help. How do you approach the situation?',
          options: [
            { id: 'o2a', text: 'Offer to pair-program with them to solve the problem together.', weights: { communication: 2, leadership: 1 } },
            { id: 'o2b', text: 'Point them to relevant documentation so they can learn to solve it themselves.', weights: { leadership: 1 } },
            { id: 'o2c', text: 'Take the task off their plate to ensure it gets done on time.', weights: { technical: 1 } },
          ],
        },
      ],
      scoringRules: {
        technical: 'You have strong technical instincts and problem-solving skills.',
        communication: 'You excel at collaboration and team communication.',
        leadership: 'You show great potential for taking initiative and leading projects.',
      },
    },
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    shortDescription: 'Collects, processes, and performs statistical analyses of data.',
    canonicalSkills: ['Problem Solving', 'Communication', 'Coding'],
    demandIndicator: 'high',
    sampleRoadmap: [
        { id: 'phase1', title: 'Beginner', steps: [
            { id: 'da-1', title: 'Learn SQL and Excel', description: 'Master the fundamentals of data querying and spreadsheet analysis.', estimatedTime: '2 months', completed: false },
            { id: 'da-2', title: 'Learn a Visualization Tool', description: 'Become proficient in Tableau or Power BI.', estimatedTime: '2 months', completed: false },
            { id: 'da-3', title: 'Complete a Data Analysis Project', description: 'Analyze a real-world dataset and present your findings.', estimatedTime: '3 months', completed: false },
        ]}
    ],
    simulation: {
      slides: [
        {
          id: 'da_s1',
          text: 'You are given a messy dataset with missing values and inconsistent formatting. What is your first step?',
          options: [
            { id: 'da_o1a', text: 'Start cleaning and pre-processing the data right away.', weights: { technical: 2 } },
            { id: 'da_o1b', text: 'Consult with the data provider to understand the data context better.', weights: { communication: 2 } },
            { id: 'da_o1c', text: 'Begin exploratory data analysis to identify patterns, even with the messy data.', weights: { technical: 1, leadership: 1 } },
          ],
        },
        {
          id: 'da_s2',
          text: 'A stakeholder disagrees with your findings and challenges your analysis. How do you respond?',
          options: [
            { id: 'da_o2a', text: 'Walk them through your methodology and data sources step-by-step.', weights: { communication: 2, leadership: 1 } },
            { id: 'da_o2b', text: 'Re-run the analysis with different parameters to see if the results change.', weights: { technical: 2 } },
            { id: 'da_o2c', text: 'Acknowledge their perspective and offer to investigate their specific concerns.', weights: { communication: 1, leadership: 1 } },
          ],
        },
      ],
      scoringRules: {
        technical: 'You have a strong analytical mindset and are skilled at working with data.',
        communication: 'You are effective at conveying complex information and collaborating with others.',
        leadership: 'You take ownership of your work and can guide others in data-driven decisions.',
      },
    },
  },
  {
    id: 'ui/ux-designer',
    title: 'UI/UX Designer',
    shortDescription: 'Creates user-friendly interfaces and engaging experiences.',
    canonicalSkills: ['Creativity', 'Problem Solving', 'Communication'],
    demandIndicator: 'high',
    sampleRoadmap: uiUxDesignerRoadmap,
    simulation: {
      slides: [],
      scoringRules: {},
    },
  },
];

export async function getMockCareerById(id: string): Promise<Career | null> {
  const career = mockCareers.find(c => c.id === id);
  // Add other careers that might be recommended but dont have a full mock yet.
  if (!career) {
    return {
        id,
        title: id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
        shortDescription: 'A brief description of this promising career.',
        canonicalSkills: ['Problem Solving', 'Communication', 'Creativity'],
        demandIndicator: 'medium',
        sampleRoadmap: [],
        simulation: { slides: [], scoringRules: {} }
    }
  }
  return career ? { ...career } : null; // Return a copy
}
