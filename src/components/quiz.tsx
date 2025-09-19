
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { CheckCircle, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const questions = [
  {
    question: 'What is the primary goal of UX design?',
    options: [
      'To make the interface look beautiful.',
      'To solve the user\'s problem in an efficient and enjoyable way.',
      'To use the latest design trends.',
      'To write clean code for the interface.',
    ],
    answer: 'To solve the user\'s problem in an efficient and enjoyable way.',
  },
  {
    question: 'Which of the following is NOT a part of a design system?',
    options: ['Color Palette', 'Typography Scale', 'Marketing Budget', 'UI Components'],
    answer: 'Marketing Budget',
  },
  {
    question: 'What is a wireframe?',
    options: [
        'A high-fidelity mockup with final colors and imagery.',
        'A basic, low-fidelity layout of a user interface.',
        'A clickable prototype for user testing.',
        'A document outlining the project requirements.',
    ],
    answer: 'A basic, low-fidelity layout of a user interface.',
  }
];

export function Quiz({ careerTitle }: { careerTitle: string }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const handleNext = () => {
    if (selectedAnswer === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
    
    setShowResult(false);
    setSelectedAnswer('');

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Quiz finished
      setShowResult(true); 
    }
  };
  
  const handleCheck = () => {
    setShowResult(true);
  }

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer('');
    setShowResult(false);
    setScore(0);
  }

  const isQuizFinished = currentQuestion === questions.length - 1 && showResult;

  return (
    <Card className="mt-12">
      <CardHeader>
        <CardTitle>Knowledge Check: {careerTitle}</CardTitle>
      </CardHeader>
      <CardContent>
        {isQuizFinished ? (
            <div className="text-center">
                <h3 className="text-2xl font-bold">Quiz Complete!</h3>
                <p className="mt-2 text-lg text-muted-foreground">Your score: {score} out of {questions.length}</p>
                <Button onClick={resetQuiz} className="mt-6">Retake Quiz</Button>
            </div>
        ) : (
        <>
            <p className="font-semibold text-lg mb-4">{currentQuestion + 1}. {questions[currentQuestion].question}</p>
            <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer} disabled={showResult}>
                {questions[currentQuestion].options.map((option, index) => {
                    const isCorrect = option === questions[currentQuestion].answer;
                    const isSelected = option === selectedAnswer;
                    
                    return (
                        <div key={index} className={cn(
                            "flex items-center space-x-2 rounded-lg p-3 transition-colors",
                            showResult && isCorrect && "bg-green-100 border-green-300 border",
                            showResult && isSelected && !isCorrect && "bg-red-100 border-red-300 border",
                        )}>
                            <RadioGroupItem value={option} id={`option-${index}`} />
                            <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">{option}</Label>
                            {showResult && isSelected && isCorrect && <CheckCircle className="h-5 w-5 text-green-600"/>}
                            {showResult && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-red-600"/>}
                            {showResult && !isSelected && isCorrect && <CheckCircle className="h-5 w-5 text-green-600"/>}
                        </div>
                    )
                })}
            </RadioGroup>
        </>
        )}
      </CardContent>
      <CardFooter>
        {!isQuizFinished && (
            showResult ? (
                 <Button onClick={handleNext} className="w-full">
                    {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                </Button>
            ) : (
                <Button onClick={handleCheck} disabled={!selectedAnswer} className="w-full">
                    Check Answer
                </Button>
            )
        )}
      </CardFooter>
    </Card>
  );
}
