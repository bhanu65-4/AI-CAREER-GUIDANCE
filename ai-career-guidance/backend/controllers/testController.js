const User = require("../models/User");
const { getCareerRecommendation, generateActionPlan } = require("../utils/careerAlgorithm");

const submitInterestTest = async (req, res) => {
  try {
    let { answers } = req.body;
    const userId = req.userId;
    console.log("Received body of intreset");
    
    // Handle if answers is wrapped in an array
    if (Array.isArray(answers) && answers.length > 0) {
      answers = answers[0];
    }
    
    // Validation
    if (!answers || typeof answers !== 'object') {
      return res.status(400).json({ message: "Invalid answers format" });
    }

    // Calculate interest score (average of all answers)
    const answerValues = Object.values(answers);
    if (answerValues.length === 0) {
      return res.status(400).json({ message: "No answers provided" });
    }

    const interestScore = answerValues.reduce((sum, val) => sum + val, 0) / answerValues.length;
    console.log("Intreset score submitted");
    
    // Convert answers to ensure all values are numbers for the Map
    const convertedAnswers = {};
    for (const [key, val] of Object.entries(answers)) {
      convertedAnswers[key] = Number(val);
    }
    
    // Update user with interest answers and score
    await User.findByIdAndUpdate(userId, {
      interestAnswers: convertedAnswers,
      interestScore: Math.round(interestScore * 10) / 10,
    });

    res.json({ message: "Interest test submitted successfully", score: Math.round(interestScore * 10) / 10 });
  } catch (error) {
    console.error("Interest test error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const submitSkillTest = async (req, res) => {
  try {
    let { answers } = req.body;
    const userId = req.userId;
    console.log("Received body ");
    
    // Handle if answers is wrapped in an array
    if (Array.isArray(answers) && answers.length > 0) {
      answers = answers[0];
    }
    
    // Validation
    if (!answers || typeof answers !== 'object') {
      return res.status(400).json({ message: "Invalid answers format" });
    }

    // Calculate skill score (average of all answers)
    const answerValues = Object.values(answers);
    if (answerValues.length === 0) {
      return res.status(400).json({ message: "No answers provided" });
    }
    
    console.log("Answer Values:", answerValues);
    console.log("Answer Values Types:", answerValues.map(v => typeof v));
    
    // Validate that all values are numbers and not NaN
    const numericAnswers = answerValues.map(val => {
      const num = Number(val);
      if (isNaN(num)) {
        throw new Error(`Invalid answer value: ${val}`);
      }
      return num;
    });
    
    const skillScore = numericAnswers.reduce((sum, val) => sum + val, 0) / numericAnswers.length;
    console.log("Calculated skill score:", skillScore);

    // Get user and update with skill answers
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const totalScore = (user.interestScore + skillScore) / 2;

    // Convert Map objects to regular objects for the algorithm
    const interestAnswers = user.interestAnswers instanceof Map
      ? Object.fromEntries(user.interestAnswers)
      : user.interestAnswers || {};

    const skillAnswersObj = typeof answers === 'object' && answers.constructor === Map
      ? Object.fromEntries(answers)
      : answers;

    // Generate career recommendation
    const recommendation = getCareerRecommendation(interestAnswers, skillAnswersObj);
    const actionPlan = generateActionPlan(recommendation.career);

    // Convert answers to ensure all values are numbers for the Map
    const convertedAnswers = {};
    for (const [key, val] of Object.entries(answers)) {
      convertedAnswers[key] = Number(val);
    }

    // Update user with all results
    await User.findByIdAndUpdate(userId, {
      skillAnswers: convertedAnswers,
      skillScore: Math.round(skillScore * 10) / 10,
      totalScore: Math.round(totalScore * 10) / 10,
      bestCareer: recommendation.career,
      careerNotes: recommendation.description,
      actionPlan: actionPlan.join("\n• "),
    });

    res.json({
      message: "Skill test submitted successfully",
      score: Math.round(skillScore * 10) / 10,
      recommendation,
      actionPlan,
    });
  } catch (error) {
    console.error("Skill test error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { submitInterestTest, submitSkillTest };