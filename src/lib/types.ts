
export type UserProfile = {
  fullName?: string;
  favoriteSubject?: string;
  hobbies?: string;
  workStyle?: 'Team' | 'Solo';
  skills?: string[];
  favoriteSubjects?: string[];
};

export type ProfileFormValues = {
    fullName?: string;
    favoriteSubject: string;
    hobbies: string;
    workStyle: 'Team' | 'Solo';
    skills: string[];
};

export type RoadmapStep = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  link?: string;
  estimatedTime?: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  skillTags?: string[];
};

export type RoadmapMilestone = {
  id: string;
  title: string;
  steps: RoadmapStep[];
};

export type CareerRecommendation = {
  jobTitle: string;
  fitPercentage: number;
  shortDescription: string;
  skills?: string[];
  sampleRoadmap?: RoadmapStep[];
};

export type SkillsAnalysis = {
  userSkills: { subject: string; value: number }[];
  marketDemand: { subject:string; value: number }[];
}

export type SimulationSlide = {
  id: string;
  text: string;
  options: {
    id: string;
    text: string;
    weights: Record<string, number>;
  }[];
};

export type Career = {
  id: string;
  title: string;
  shortDescription: string;
  canonicalSkills: string[];
  demandIndicator: 'high' | 'medium' | 'low';
  sampleRoadmap: RoadmapMilestone[];
  simulation: {
    slides: SimulationSlide[];
    scoringRules: Record<string, string>;
  };
};

export type SimulationResult = {
  id?: string;
  careerId: string;
  choices: { slideId: string; optionId: string }[];
  score: Record<string, number>;
  insight: string;
  createdAt: number; // Using timestamp for Firestore compatibility
};

export type UserRoadmap = {
    steps: Record<string, {
        completed: boolean;
        completedAt: number | null;
    }>;
    updatedAt: number;
}
