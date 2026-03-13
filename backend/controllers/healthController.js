const HealthData = require("../models/HealthData");

// POST /api/health/log  (protected)
exports.logHealthData = async (req, res, next) => {
  try {
    const { weight, steps, calories, sleep, heartRate, bp, glucose, date } = req.body;

    const entry = await HealthData.create({
      userId: req.user._id,
      weight,
      steps,
      calories,
      sleep,
      heartRate,
      bp,
      glucose,
      date: date || new Date(),
    });

    res.status(201).json({ success: true, message: "Health data logged.", data: entry });
  } catch (error) {
    next(error);
  }
};

// GET /api/health/history  (protected)
exports.getHealthHistory = async (req, res, next) => {
  try {
    const { limit = 30, page = 1 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const [data, total] = await Promise.all([
      HealthData.find({ userId: req.user._id })
        .sort({ date: -1 })
        .skip(skip)
        .limit(Number(limit)),
      HealthData.countDocuments({ userId: req.user._id }),
    ]);

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      data,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/health/latest  (protected)
exports.getLatestHealthData = async (req, res, next) => {
  try {
    const latest = await HealthData.findOne({ userId: req.user._id }).sort({ date: -1 });
    if (!latest) {
      return res.status(404).json({ success: false, message: "No health data found." });
    }
    res.status(200).json({ success: true, data: latest });
  } catch (error) {
    next(error);
  }
};

// PUT /api/health/:id  (protected)
exports.updateHealthData = async (req, res, next) => {
  try {
    const entry = await HealthData.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!entry) {
      return res.status(404).json({ success: false, message: "Health entry not found." });
    }

    res.status(200).json({ success: true, message: "Health entry updated.", data: entry });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/health/:id  (protected)
exports.deleteHealthData = async (req, res, next) => {
  try {
    const entry = await HealthData.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!entry) {
      return res.status(404).json({ success: false, message: "Health entry not found." });
    }
    res.status(200).json({ success: true, message: "Health entry deleted." });
  } catch (error) {
    next(error);
  }
};

// GET /api/health/summary  (protected) — aggregated stats
exports.getHealthSummary = async (req, res, next) => {
  try {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const summary = await HealthData.aggregate([
      {
        $match: {
          userId: req.user._id,
          date: { $gte: thirtyDaysAgo },
        },
      },
      {
        $group: {
          _id: null,
          avgWeight: { $avg: "$weight" },
          avgSteps: { $avg: "$steps" },
          avgCalories: { $avg: "$calories" },
          avgSleep: { $avg: "$sleep" },
          avgHeartRate: { $avg: "$heartRate" },
          avgGlucose: { $avg: "$glucose" },
          totalEntries: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      period: "Last 30 days",
      summary: summary[0] || {},
    });
  } catch (error) {
    next(error);
  }
};
