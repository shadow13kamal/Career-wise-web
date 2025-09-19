export type UserProfile = {
  favoriteSubject: string;
  hobbies: string;
  workStyle: 'Team' | 'Solo';
  skills: string[];
  favoriteSubjects: string[];
};

export type RoadmapStep = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  link?: string;
};

export type CareerRecommendation = {
  jobTitle: string;
  fitPercentage: number;
  shortDescription: string;
  skills: string[];
  sampleRoadmap: RoadmapStep[];
};

export type SkillsAnalysis = {
  userSkills: { subject: string; value: number }[];
  marketDemand: { subject:string; value: number }[];
}
