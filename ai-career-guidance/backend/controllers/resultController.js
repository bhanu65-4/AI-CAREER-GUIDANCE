const User = require("../models/User");

const getResult = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findById(userId).select(
      "interestScore skillScore totalScore bestCareer careerNotes actionPlan learningResources"
    );

    console.log("User result data:", {
      userId,
      interestScore: user?.interestScore,
      skillScore: user?.skillScore,
      bestCareer: user?.bestCareer,
      hasCareer: !!user?.bestCareer
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.bestCareer) {
      return res.status(400).json({ message: "Complete both tests first" });
    }

    res.json({
      interestScore: user.interestScore,
      skillScore: user.skillScore,
      totalScore: user.totalScore,
      bestCareer: user.bestCareer,
      careerNotes: user.careerNotes,
      actionPlan: user.actionPlan,
      learningResources: user.learningResources,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getResult };