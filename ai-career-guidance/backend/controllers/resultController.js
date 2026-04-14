const User = require("../models/User");

const getResult = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findById(userId).select(
      "interestScore skillScore totalScore bestCareer careerNotes actionPlan learningResources resourceProgress"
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
      resourceProgress: user.resourceProgress,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const updateResourceProgress = async (req, res) => {
  try {
    const userId = req.userId;
    const { resourceIndex, done, percentage, relearn } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.resourceProgress) {
      user.resourceProgress = [];
    }

    // Find or create progress entry
    let progress = user.resourceProgress.find(p => p.resourceIndex === resourceIndex);
    if (!progress) {
      progress = { resourceIndex, done: false, percentage: 0, relearn: false };
      user.resourceProgress.push(progress);
    }

    if (done !== undefined) progress.done = done;
    if (percentage !== undefined) progress.percentage = percentage;
    if (relearn !== undefined) progress.relearn = relearn;

    await user.save();

    res.json({ message: "Progress updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getResult, updateResourceProgress };