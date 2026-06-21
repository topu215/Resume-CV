const CV = require('../models/CV');

const buildPayload = (body) => ({
  templateId: body.templateId || 'modern',
  title: body.title || 'My CV',
  personalInfo: body.personalInfo || {},
  experience: body.experience || [],
  education: body.education || [],
  skills: body.skills || [],
  projects: body.projects || [],
  certifications: body.certifications || [],
});

const getMyCVs = async (req, res) => {
  try {
    const cvs = await CV.find({ userId: req.user._id }).sort({
      updatedAt: -1,
    });
    return res.json(cvs);
  } catch (error) {
    return res
      .status(500)
      .json({ message: 'Failed to fetch CVs', error: error.message });
  }
};

const getCVById = async (req, res) => {
  try {
    const cv = await CV.findOne({ _id: req.params.id, userId: req.user._id });
    if (!cv) return res.status(404).json({ message: 'CV not found' });
    return res.json(cv);
  } catch (error) {
    return res
      .status(500)
      .json({ message: 'Failed to fetch CV', error: error.message });
  }
};

const createCV = async (req, res) => {
  try {
    const payload = buildPayload(req.body);
    const cv = await CV.create({ ...payload, userId: req.user._id });
    return res.status(201).json(cv);
  } catch (error) {
    return res
      .status(500)
      .json({ message: 'Failed to save CV', error: error.message });
  }
};

const updateCV = async (req, res) => {
  try {
    const payload = buildPayload(req.body);
    const cv = await CV.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { $set: payload },
      { new: true, runValidators: true }
    );
    if (!cv) return res.status(404).json({ message: 'CV not found' });
    return res.json(cv);
  } catch (error) {
    return res
      .status(500)
      .json({ message: 'Failed to update CV', error: error.message });
  }
};

const deleteCV = async (req, res) => {
  try {
    const cv = await CV.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!cv) return res.status(404).json({ message: 'CV not found' });
    return res.json({ message: 'CV deleted' });
  } catch (error) {
    return res
      .status(500)
      .json({ message: 'Failed to delete CV', error: error.message });
  }
};

module.exports = { getMyCVs, getCVById, createCV, updateCV, deleteCV };