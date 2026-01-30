import React from 'react';
import { Badge } from '../ui/Badge';
import { OptionButton } from './OptionButton';
import { Question } from '../../context/AppContext';
interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedOption?: number;
  onOptionSelect: (optionIndex: number) => void;
}
export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedOption,
  onOptionSelect
}: QuestionCardProps) {
  const optionKeys = ['A', 'B', 'C', 'D'];
  return (
    <div className="w-full max-w-3xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500">
          Question {questionNumber} of {totalQuestions}
        </span>
        <Badge
          variant={
          question.difficulty === 'Easy' ?
          'success' :
          question.difficulty === 'Medium' ?
          'warning' :
          'error'
          }>

          {question.difficulty}
        </Badge>
      </div>

      <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-8 leading-relaxed">
        {question.text}
      </h2>

      <div className="space-y-3">
        {question.options.map((option, index) =>
        <OptionButton
          key={index}
          optionKey={optionKeys[index]}
          text={option}
          selected={selectedOption === index}
          onClick={() => onOptionSelect(index)} />

        )}
      </div>
    </div>);

}