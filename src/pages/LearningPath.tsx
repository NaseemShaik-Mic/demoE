import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const LearningPath = () => {
  const [learningPath, setLearningPath] = useState<any[]>([]);
  const [completed, setCompleted] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const savedPath = localStorage.getItem("learningPath");
    if (savedPath) setLearningPath(JSON.parse(savedPath));

    const savedProgress = localStorage.getItem("completedLessons");
    if (savedProgress) setCompleted(JSON.parse(savedProgress));
  }, []);

  useEffect(() => {
    localStorage.setItem("completedLessons", JSON.stringify(completed));
  }, [completed]);

  const toggleComplete = (id: string) => {
    setCompleted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const calculateProgress = () => {
    if (!learningPath.length) return 0;
    const done = Object.values(completed).filter(Boolean).length;
    return Math.round((done / learningPath.length) * 100);
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-10">
      <h1 className="text-4xl font-bold mb-6">📚 Your Learning Path</h1>

      {/* Progress Bar */}
      <div className="w-full bg-muted rounded-full h-4 mb-6">
        <div
          className="bg-primary h-4 rounded-full"
          style={{ width: `${calculateProgress()}%` }}
        />
      </div>
      <p className="mb-10 text-lg">Progress: {calculateProgress()}%</p>

      {/* Lessons */}
      <ul className="space-y-4">
        {learningPath.map((lesson) => (
          <Card
            key={lesson.id}
            className="p-6 flex flex-col md:flex-row items-start justify-between"
          >
            <div>
              <h2 className="font-semibold text-xl">{lesson.title}</h2>
              {lesson.description && (
                <p className="text-muted-foreground">{lesson.description}</p>
              )}
              {/* Example: Assessment placeholder */}
              <p className="text-sm mt-2 italic">Assessment: Quiz coming soon...</p>
            </div>
            <input
              type="checkbox"
              checked={!!completed[lesson.id]}
              onChange={() => toggleComplete(lesson.id)}
              className="ml-4 mt-2"
            />
          </Card>
        ))}
      </ul>
    </div>
  );
};

export default LearningPath;
