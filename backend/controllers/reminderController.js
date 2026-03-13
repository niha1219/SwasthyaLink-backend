const MedicineReminder = require("../models/MedicineReminder");

// POST /api/reminders/add  (protected)
exports.addReminder = async (req, res, next) => {
  try {
    const { medicineName, dosage, time, frequency, customDays, startDate, endDate, notes } = req.body;

    if (!medicineName || !dosage || !time) {
      return res.status(400).json({
        success: false,
        message: "medicineName, dosage, and time are required.",
      });
    }

    const reminder = await MedicineReminder.create({
      userId: req.user._id,
      medicineName,
      dosage,
      time,
      frequency: frequency || "daily",
      customDays: customDays || [],
      startDate: startDate || new Date(),
      endDate: endDate || null,
      notes: notes || "",
    });

    res.status(201).json({ success: true, message: "Reminder added.", data: reminder });
  } catch (error) {
    next(error);
  }
};

// GET /api/reminders  (protected — returns current user's reminders)
exports.getReminders = async (req, res, next) => {
  try {
    const { active } = req.query;
    const filter = { userId: req.user._id };
    if (active !== undefined) filter.isActive = active === "true";

    const reminders = await MedicineReminder.find(filter).sort({ time: 1 });

    res.status(200).json({ success: true, count: reminders.length, data: reminders });
  } catch (error) {
    next(error);
  }
};

// GET /api/reminders/:userId  (protected — same user or admin)
exports.getRemindersByUser = async (req, res, next) => {
  try {
    // Only allow users to fetch their own reminders
    if (req.user._id.toString() !== req.params.userId) {
      return res.status(403).json({ success: false, message: "Access denied." });
    }

    const reminders = await MedicineReminder.find({ userId: req.params.userId }).sort({ time: 1 });

    res.status(200).json({ success: true, count: reminders.length, data: reminders });
  } catch (error) {
    next(error);
  }
};

// PUT /api/reminders/:id  (protected)
exports.updateReminder = async (req, res, next) => {
  try {
    const reminder = await MedicineReminder.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!reminder) {
      return res.status(404).json({ success: false, message: "Reminder not found." });
    }

    res.status(200).json({ success: true, message: "Reminder updated.", data: reminder });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/reminders/:id  (protected)
exports.deleteReminder = async (req, res, next) => {
  try {
    const reminder = await MedicineReminder.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!reminder) {
      return res.status(404).json({ success: false, message: "Reminder not found." });
    }

    res.status(200).json({ success: true, message: "Reminder deleted." });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/reminders/:id/toggle  (protected — toggle isActive)
exports.toggleReminder = async (req, res, next) => {
  try {
    const reminder = await MedicineReminder.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!reminder) {
      return res.status(404).json({ success: false, message: "Reminder not found." });
    }

    reminder.isActive = !reminder.isActive;
    await reminder.save();

    res.status(200).json({
      success: true,
      message: `Reminder ${reminder.isActive ? "activated" : "deactivated"}.`,
      data: reminder,
    });
  } catch (error) {
    next(error);
  }
};
