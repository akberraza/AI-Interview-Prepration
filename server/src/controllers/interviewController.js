const openai = require("../utils/openrouter");
const InterviewSession = require("../models/interviewSession.js");
const interviewSession = require("../models/interviewSession.js");

exports.generateQuestions = async (req, res) => {
  try {
    const { role, level } = req.body;

    if (!role || !level) {
      return res.status(400).json({ message: "Role and level required" });
    }

    const prompt = `
Generate 5 ${level} level interview questions 
for a ${role} position.

Return ONLY a JSON array like this:
[
  "Question 1",
  "Question 2",
  "Question 3",
  "Question 4",
  "Question 5"
]
`;

     const response = await openai.chat.completions.create({
      model: "arcee-ai/trinity-large-preview:free", 
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    });

    const text = response.choices[0].message.content;

    const questions = JSON.parse(text);


    res.json({ questions });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to generate questions" });
  }
};

exports.submitInterview = async(req, res) =>{
  try {
    
    const {role, level, questions} = req.body;

    if(!role || !level || !questions){
       return res.status(400).jons({
        message: "Missing data"
       });
    }

    const prompt = `
     Evaluate the following interview answers.

     For each question: 
     - Give score out of 10
     - Give short feedback

     Return ONLY JSON in this format:
     [
      {
        "question": "...",
        "score": 8,
        "feedback": "Good answer but missing details..."
      }
     ]

     Questions and Answers: 
     ${questions
      .map((q, i)=>
        `
        Question ${i+1}: ${q.question}
        Answer: ${q.answer}
      `)
      .join("\n")}
    `;

    const response = await openai.chat.completions.create({
      model: "arcee-ai/trinity-large-preview:free",
      messages: [{role: "User", content: prompt}],
      temperature: 0.7
    });

    const aiText = response.choices[0].message.content;
    const evaluation = JSON.parse(aiText);

    // Merge answer with evaluate
    const merged = questions.map((q, index)=>({
      question: q.question,
      answer: q.answer,
      score: evaluation[index].score,
      feedback: evaluation[index].feedback
    }));

    const overallScore = 
       merged.reduce((acc, curr) => acc + curr.score, 0) /
       merged.length;

    const session = await interviewSession.create({
      user: req.user._id,
      jobRole: role,
      experienceLevel: merged,
      overallScore
    });

    res.json({
      sessionId: session._id,
      overallScore,
      questions: merged
    })

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Evaluation failed"
    });
  }
}