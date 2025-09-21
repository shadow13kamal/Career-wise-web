import 'dotenv/config';
import { generateCareerRecommendations } from './generate-career-recommendations.js';

const mockInput = {
  favoriteSubjects: ['Math', 'Computer Science'],
  hobbies: 'Chess, Coding',
  workStyle: 'Solo',
  skills: ['Problem Solving', 'Programming']
};

generateCareerRecommendations(mockInput as any)
  .then(result => {
    console.log('Test result:', result);
  })
  .catch(error => {
    console.error('Test error:', error);
  });
