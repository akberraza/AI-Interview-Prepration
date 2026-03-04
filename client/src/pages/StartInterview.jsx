import { useState } from "react";
import api from "../lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const StartInterview = () => {
  const [role, setRole] = useState("");
  const [level, setLevel] = useState("");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    const { data } = await api.post("/interview/generate", {
      role,
      level,
    });
    setQuestions(data.questions);
    setAnswers(data.questions.map((q) => ({ question: q, answer: "" })));
  };

  const handleAnswerChange = (index, value) => {
    const updated = [...answers];
    updated[index].answer = value;
    setAnswers(updated);
  };

  const handleSubmit = async () => {
    setLoading(true);
    const { data } = await api.post("/interview/submit", {
      role,
      level,
      questions: answers,
    });
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="p-10 max-w-3xl mx-auto">
      {!questions.length && (
        <Card className="p-6">
          <CardContent>
            <input
              placeholder="Role"
              className="border p-2 w-full mb-3"
              onChange={(e) => setRole(e.target.value)}
            />
            <input
              placeholder="Level"
              className="border p-2 w-full mb-3"
              onChange={(e) => setLevel(e.target.value)}
            />
            <Button onClick={handleGenerate}>
              Generate Questions
            </Button>
          </CardContent>
        </Card>
      )}

      {questions.length > 0 && !result && (
        <div className="space-y-6">
          {questions.map((q, i) => (
            <Card key={i} className="p-4">
              <CardContent>
                <p className="font-semibold mb-2">{q}</p>
                <Textarea
                  placeholder="Your Answer..."
                  onChange={(e) =>
                    handleAnswerChange(i, e.target.value)
                  }
                />
              </CardContent>
            </Card>
          ))}

          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Evaluating..." : "Submit Answers"}
          </Button>
        </div>
      )}

      {result && (
        <div className="mt-6">
          <h2 className="text-2xl font-bold">
            Overall Score: {result.overallScore.toFixed(1)} / 10
          </h2>

          {result.questions.map((q, i) => (
            <Card key={i} className="p-4 mt-4">
              <CardContent>
                <p className="font-semibold">{q.question}</p>
                <p className="text-sm text-gray-600 mt-2">
                  Score: {q.score}/10
                </p>
                <p className="mt-2">{q.feedback}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default StartInterview;