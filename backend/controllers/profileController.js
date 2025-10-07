const User = require("../models/User");
const Profile = require("../models/Profile");

exports.getProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    // Get user signup details
    const user = await User.findById(userId).select("-passwordHash");
    if (!user) return res.status(404).json({ message: "User not found" });

    // Get additional profile details (if any)
    const profile = await Profile.findOne({ userId });

    // Merge data: signup info takes priority, fallback to profile, then default
    const mergedProfile = {
      firstName: user.firstName || "John",
      lastName: user.lastName || "Doe",
      email: user.email,
      gender: user.gender || "Other",
      dob: user.dob || null,
      bio: profile?.bio || "This is your bio",
      locationCity: profile?.locationCity || "Unknown",
      heightCM: profile?.heightCM || 170,
      weightKG: profile?.weightKG || 70,
      occupation: profile?.occupation || "Not specified",
      education: profile?.education || "Not specified",
      interests: profile?.interests || [],
      photos: profile?.photos || [],
      relationshipType: profile?.relationshipType || "Any",
      visibilityStatus: profile?.visibilityStatus || "Public",
    };

    res.json(mergedProfile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update profile
exports.updateProfile = async (req, res) => {
  const userId = req.params.userId;
  const updateData = req.body;

  try {
    // Adjust the query field according to your schema
    let profile = await Profile.findOne({ userId: userId });

    if (!profile) {
      // Create a new profile
      profile = new Profile({ userId: userId, ...updateData });
    } else {
      // Update existing profile
      Object.keys(updateData).forEach((key) => {
        profile[key] = updateData[key];
      });
    }

    const savedProfile = await profile.save();
    res.status(200).json(savedProfile);
  } catch (err) {
    console.error("Profile update error:", err.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};