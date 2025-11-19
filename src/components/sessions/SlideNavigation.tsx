import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { ChevronLeft, ChevronRight, FileText, Target, Play, CheckCircle } from 'lucide-react';
import { Question } from '../questions/QuestionBank';

interface Slide {
  slideNumber: number;
  title: string;
  thumbnail?: string;
  questions: Question[];
}

interface SlideNavigationProps {
  slides: Slide[];
  currentSlide: number;
  onSlideChange: (slideNumber: number) => void;
  onTriggerQuestion: (question: Question, slideNumber: number) => void;
  isLive?: boolean;
}

export const SlideNavigation: React.FC<SlideNavigationProps> = ({
  slides,
  currentSlide,
  onSlideChange,
  onTriggerQuestion,
  isLive = false
}) => {
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);

  const currentSlideData = slides.find(s => s.slideNumber === currentSlide);
  const currentIndex = slides.findIndex(s => s.slideNumber === currentSlide);

  const goToPrevious = () => {
    if (currentIndex > 0) {
      onSlideChange(slides[currentIndex - 1].slideNumber);
    }
  };

  const goToNext = () => {
    if (currentIndex < slides.length - 1) {
      onSlideChange(slides[currentIndex + 1].slideNumber);
    }
  };

  const handleTriggerQuestion = (question: Question) => {
    if (isLive) {
      onTriggerQuestion(question, currentSlide);
      setSelectedQuestion(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Current Slide Display */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <FileText className="h-5 w-5 text-indigo-600" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Slide {currentSlide} of {slides.length}
              </h3>
              <p className="text-sm text-gray-500">
                {currentSlideData?.title || 'Untitled Slide'}
              </p>
            </div>
          </div>
          {isLive && (
            <Badge variant="danger" size="sm">
              🔴 LIVE
            </Badge>
          )}
        </div>

        {/* Slide Navigation Controls */}
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="outline"
            onClick={goToPrevious}
            disabled={currentIndex === 0}
            leftIcon={<ChevronLeft className="h-4 w-4" />}
          >
            Previous
          </Button>
          
          <div className="flex space-x-2">
            {slides.map((slide, index) => (
              <button
                key={slide.slideNumber}
                onClick={() => onSlideChange(slide.slideNumber)}
                className={`
                  w-10 h-10 rounded-lg border-2 transition-all
                  ${currentSlide === slide.slideNumber
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'bg-white border-gray-300 text-gray-700 hover:border-indigo-400'
                  }
                  ${slide.questions.length > 0 ? 'relative' : ''}
                `}
                title={`Slide ${slide.slideNumber}: ${slide.title}`}
              >
                {slide.slideNumber}
                {slide.questions.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                    <span className="text-xs text-white font-bold">{slide.questions.length}</span>
                  </span>
                )}
              </button>
            ))}
          </div>

          <Button
            variant="outline"
            onClick={goToNext}
            disabled={currentIndex === slides.length - 1}
            rightIcon={<ChevronRight className="h-4 w-4" />}
          >
            Next
          </Button>
        </div>
      </Card>

      {/* Questions for Current Slide */}
      {currentSlideData && currentSlideData.questions.length > 0 && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-semibold text-gray-900 flex items-center">
              <Target className="h-4 w-4 mr-2 text-indigo-600" />
              Questions for Slide {currentSlide}
            </h4>
            <Badge variant="info" size="sm">
              {currentSlideData.questions.length} question{currentSlideData.questions.length !== 1 ? 's' : ''}
            </Badge>
          </div>

          <div className="space-y-3">
            {currentSlideData.questions.map((question) => (
              <div
                key={question.id}
                className={`
                  p-4 rounded-lg border-2 transition-all
                  ${selectedQuestion?.id === question.id
                    ? 'bg-indigo-50 border-indigo-300'
                    : 'bg-white border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <Badge
                        variant={
                          question.difficulty === 'easy' ? 'success' :
                          question.difficulty === 'medium' ? 'warning' : 'danger'
                        }
                        size="sm"
                      >
                        {question.difficulty}
                      </Badge>
                      {question.category && (
                        <span className="text-xs text-gray-500">{question.category}</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-900 line-clamp-2">
                      {question.question}
                    </p>
                    <div className="mt-2 flex items-center space-x-2 text-xs text-gray-500">
                      <Clock className="h-3 w-3" />
                      <span>{question.timeLimit || 30}s time limit</span>
                    </div>
                  </div>
                  
                  <div className="ml-4 flex flex-col space-y-2">
                    <Button
                      variant={selectedQuestion?.id === question.id ? 'primary' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedQuestion(question)}
                      leftIcon={<Target className="h-4 w-4" />}
                    >
                      Select
                    </Button>
                    {isLive && (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleTriggerQuestion(question)}
                        leftIcon={<Play className="h-4 w-4" />}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        Trigger
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {currentSlideData && currentSlideData.questions.length === 0 && (
        <Card className="p-6 bg-yellow-50 border-yellow-200">
          <div className="flex items-center space-x-2 text-yellow-800">
            <Target className="h-5 w-5" />
            <p className="text-sm">
              No questions generated for this slide yet. Questions will be auto-generated from uploaded PDF/PPT.
            </p>
          </div>
        </Card>
      )}
    </div>
  );
};


