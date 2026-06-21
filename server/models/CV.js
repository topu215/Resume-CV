const mongoose = require('mongoose');

const { Schema } = mongoose;

const experienceSchema = new Schema(
  {
    company: { type: String, default: '' },
    role: { type: String, default: '' },
    duration: { type: String, default: '' },
    description: { type: String, default: '' },
  },
  { _id: false }
);

const educationSchema = new Schema(
  {
    institution: { type: String, default: '' },
    degree: { type: String, default: '' },
    year: { type: String, default: '' },
    cgpa: { type: String, default: '' },
  },
  { _id: false }
);

const projectSchema = new Schema(
  {
    title: { type: String, default: '' },
    techStack: { type: String, default: '' },
    description: { type: String, default: '' },
    githubLink: { type: String, default: '' },
  },
  { _id: false }
);

const certificationSchema = new Schema(
  {
    name: { type: String, default: '' },
    issuer: { type: String, default: '' },
    year: { type: String, default: '' },
  },
  { _id: false }
);

const personalInfoSchema = new Schema(
  {
    name: { type: String, default: '' },
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    github: { type: String, default: '' },
    address: { type: String, default: '' },
    summary: { type: String, default: '' },
    photoUrl: { type: String, default: '' },
  },
  { _id: false }
);

const cvSchema = new Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    templateId: {
      type: String,
      enum: ['classic', 'modern', 'minimal'],
      default: 'modern',
    },
    title: { type: String, default: 'My CV' },
    personalInfo: { type: personalInfoSchema, default: () => ({}) },
    experience: { type: [experienceSchema], default: [] },
    education: { type: [educationSchema], default: [] },
    skills: { type: [String], default: [] },
    projects: { type: [projectSchema], default: [] },
    certifications: { type: [certificationSchema], default: [] },
  },
  { timestamps: true }
);

cvSchema.virtual('id').get(function () {
  return this._id.toHexString();
});

cvSchema.set('toJSON', { virtuals: true });
cvSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('CV', cvSchema);