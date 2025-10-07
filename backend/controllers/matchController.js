const MatchRecord = require("../models/MatchRecord");
const User = require("../models/User");
const Profile = require("../models/Profile");

// ✅ Create a new match record
exports.createMatch = async (req, res) => {
  try {
    const { userAId, userBId, matchScore } = req.body;

    if (userAId === userBId)
      return res.status(400).json({ message: "Cannot match with yourself" });

    const existing = await MatchRecord.findOne({
      $or: [
        { userAId, userBId },
        { userAId: userBId, userBId: userAId },
      ],
    });

    if (existing)
      return res.status(400).json({ message: "Match already exists" });

    const match = await MatchRecord.create({ userAId, userBId, matchScore });
    res.status(201).json(match);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get matches for a specific user
exports.getMatchesForUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const matches = await MatchRecord.find({
      $or: [{ userAId: userId }, { userBId: userId }],
      status: "Accepted",
    })
      .populate({
        path: "userAId",
        select: "firstName lastName gender dob",
      })
      .populate({
        path: "userBId",
        select: "firstName lastName gender dob",
      });

    // Get profile data for each user
    const result = await Promise.all(
      matches.map(async (match) => {
        const otherUserId =
          match.userAId._id.toString() === userId
            ? match.userBId._id
            : match.userAId._id;

        const user = await User.findById(otherUserId).select(
          "firstName lastName gender dob"
        );
        const profile = await Profile.findOne({ userId: otherUserId });

        return {
          id: match._id,
          name: `${user.firstName} ${user.lastName}`,
          gender: user.gender,
          age:
            new Date().getFullYear() -
            new Date(user.dob).getFullYear(),
          bio: profile?.bio || "No bio added yet.",
          interests: profile?.interests
            ? profile.interests.split(",").map((i) => i.trim())
            : [],
          location: profile?.locationCity || "Not specified",
          height: profile?.heightCM || "N/A",
          weight: profile?.weightKG || "N/A",
          skinColor: profile?.skinColor || "Other",
          relationshipType: profile?.relationshipType || "Any",
          matchScore: match.matchScore || 80,
        };
      })
    );

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
