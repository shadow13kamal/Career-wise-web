
'use server';

import { db } from '@/lib/firebase';
import { doc, setDoc, getDoc, updateDoc, collection, addDoc, getDocs, query, orderBy } from 'firebase/firestore';
import type { UserProfile, RoadmapStep, CareerRecommendation, SkillsAnalysis, SimulationResult, UserRoadmap, Career, RoadmapMilestone } from '@/lib/types';
import { revalidatePath } from 'next/cache';
import { generateLearningRoadmap } from '@/ai/flows/generate-learning-roadmap';
import { getMockCareerById } from './mock-data';

export async function saveUserProfile(uid: string, profile: Partial<UserProfile>) {
  try {
    const userDocRef = doc(db, 'users', uid);
    // Use merge:true to update existing fields or create the doc if it doesn't exist.
    await setDoc(userDocRef, { profile }, { merge: true });
    revalidatePath('/');
    revalidatePath('/dashboard');
    revalidatePath('/profile');
  } catch (error) {
    console.error('Error saving user profile:', error);
    throw new Error('Could not save user profile.');
  }
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
    try {
        const userDocRef = doc(db, 'users', uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
            // The profile data is nested under a 'profile' field.
            return userDoc.data().profile as UserProfile;
        }
        return null;
    } catch (error) {
        console.error("Error getting user profile:", error);
        return null;
    }
}


export async function getRoadmap(uid: string): Promise<RoadmapStep[]> {
  const userDocRef = doc(db, 'users', uid);
  const userDoc = await getDoc(userDocRef);
  if (userDoc.exists() && userDoc.data().roadmap) {
    return userDoc.data().roadmap;
  }
  
  const profile = await getUserProfile(uid);
  if (profile?.favoriteSubject) {
    const newRoadmap = await generateLearningRoadmap({ favoriteSubject: profile.favoriteSubject });
    if (newRoadmap) {
        await setDoc(userDocRef, { roadmap: newRoadmap }, { merge: true });
        return newRoadmap;
    }
  }

  const defaultRoadmap: RoadmapStep[] = [
    { id: 'course', title: 'Complete an online course', description: 'Find a free course on a topic you are interested in.', completed: false, link: 'https://www.coursera.org/' },
    { id: 'project', title: 'Build a small project', description: 'Apply your new skills to create something.', completed: false },
    { id: 'community', title: 'Join a community', description: 'Connect with others in your field of interest.', completed: false, link: 'https://dev.to/' },
  ];
  await setDoc(userDocRef, { roadmap: defaultRoadmap }, { merge: true });
  return defaultRoadmap;
}

export async function updateRoadmapStep(uid: string, stepId: string, completed: boolean) {
  try {
    const userDocRef = doc(db, 'users', uid);
    const userDoc = await getDoc(userDocRef);
    if (userDoc.exists() && userDoc.data().roadmap) {
      const roadmap = userDoc.data().roadmap as RoadmapStep[];
      const updatedRoadmap = roadmap.map(step =>
        step.id === stepId ? { ...step, completed } : step
      );
      await updateDoc(userDocRef, { roadmap: updatedRoadmap });
      revalidatePath('/roadmap');
    }
  } catch (error) {
    console.error('Error updating roadmap:', error);
    throw new Error('Could not update roadmap step.');
  }
}

export async function saveCareerRecommendations(uid: string, recommendations: CareerRecommendation[]) {
    try {
        const userDocRef = doc(db, 'users', uid);
        await setDoc(userDocRef, { recommendations }, { merge: true });
    } catch (error) {
        console.error('Error saving recommendations:', error);
        throw new Error('Could not save recommendations.');
    }
}

export async function getCareerRecommendations(uid: string): Promise<CareerRecommendation[] | null> {
    const userDocRef = doc(db, 'users', uid);
    const userDoc = await getDoc(userDocRef);
    if (userDoc.exists() && userDoc.data().recommendations) {
        return userDoc.data().recommendations;
    }
    return null;
}

export async function saveSkillsAnalysis(uid: string, analysis: SkillsAnalysis) {
    try {
        const userDocRef = doc(db, 'users', uid);
        await setDoc(userDocRef, { analysis }, { merge: true });
    } catch (error) {
        console.error('Error saving skills analysis:', error);
        throw new Error('Could not save skills analysis.');
    }
}

export async function getSkillsAnalysis(uid: string): Promise<SkillsAnalysis | null> {
    const userDocRef = doc(db, 'users', uid);
    const userDoc = await getDoc(userDocRef);
    if (userDoc.exists() && userDoc.data().analysis) {
        return userDoc.data().analysis;
    }
    return null;
}

export async function getCareer(careerId: string): Promise<Career | null> {
  const career = await getMockCareerById(careerId);
  
  if (career && (!career.sampleRoadmap || career.sampleRoadmap.length === 0)) {
    const generatedRoadmap = await generateLearningRoadmap({ favoriteSubject: career.title });
    const milestone: RoadmapMilestone = {
      id: 'generated-milestone',
      title: 'Getting Started',
      steps: generatedRoadmap,
    };
    career.sampleRoadmap = [milestone];
  }
  
  return career;
}

export async function saveSimulationResult(uid: string, result: Omit<SimulationResult, 'createdAt'>): Promise<string> {
    try {
        const simulationsColRef = collection(db, 'users', uid, 'simulations');
        const finalResult: SimulationResult = {
            ...result,
            createdAt: Date.now(),
        };
        const docRef = await addDoc(simulationsColRef, finalResult);
        revalidatePath('/profile');
        return docRef.id;
    } catch (error) {
        console.error("Error saving simulation result:", error);
        throw new Error("Could not save simulation result.");
    }
}

export async function getSimulationHistory(uid: string): Promise<SimulationResult[]> {
    try {
        const simulationsColRef = collection(db, 'users', uid, 'simulations');
        const q = query(simulationsColRef, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const history: SimulationResult[] = [];
        querySnapshot.forEach((doc) => {
            history.push({ id: doc.id, ...doc.data() } as SimulationResult);
        });
        return history;
    } catch (error) {
        console.error("Error getting simulation history:", error);
        return [];
    }
}


export async function getRoadmapForCareer(uid: string, careerId: string): Promise<UserRoadmap | null> {
    try {
        const roadmapDocRef = doc(db, 'users', uid, 'roadmaps', careerId);
        const docSnap = await getDoc(roadmapDocRef);
        if (docSnap.exists()) {
            return docSnap.data() as UserRoadmap;
        }
        return null;
    } catch (error) {
        console.error("Error fetching roadmap:", error);
        return null;
    }
}

export async function updateRoadmapForCareer(uid: string, careerId: string, stepId: string, completed: boolean): Promise<void> {
    try {
        const roadmapDocRef = doc(db, 'users', uid, 'roadmaps', careerId);
        const newStepData = {
            [stepId]: {
                completed,
                completedAt: completed ? Date.now() : null
            }
        };

        await setDoc(roadmapDocRef, { 
            steps: newStepData,
            updatedAt: Date.now()
        }, { merge: true });
        
        revalidatePath(`/roadmap/${careerId}`);
    } catch (error) {
        console.error("Error updating roadmap step:", error);
        throw new Error("Could not update roadmap step.");
    }
}
