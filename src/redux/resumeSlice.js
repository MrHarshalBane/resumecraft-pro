import { createSlice } from '@reduxjs/toolkit';
import { sampleResume, emptyResume } from '../data/sampleData';

// Attempt to load previously saved resume from localStorage
const loadInitialState = () => {
  try {
    const saved = localStorage.getItem('resumecraft_active_resume');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed to load from local storage', e);
  }
  return sampleResume;
};

const initialState = loadInitialState();

export const resumeSlice = createSlice({
  name: 'resume',
  initialState,
  reducers: {
    // Template & styling actions
    setSkin: (state, action) => {
      state.skin = action.payload;
    },
    setThemeColor: (state, action) => {
      state.themeColor = action.payload;
    },
    setFontFamily: (state, action) => {
      state.fontFamily = action.payload;
    },
    setSpacing: (state, action) => {
      state.spacing = action.payload;
    },

    // Contact info actions
    updateContact: (state, action) => {
      state.contact = { ...state.contact, ...action.payload };
    },

    // Education actions
    addEducation: (state, action) => {
      const newEdu = action.payload || {
        id: 'edu-' + Date.now(),
        college: '',
        degree: '',
        fieldOfStudy: '',
        city: '',
        state: '',
        startYear: '',
        endYear: '',
        cgpa: '',
        description: '',
      };
      state.education.push(newEdu);
    },
    updateEducation: (state, action) => {
      const { id, data } = action.payload;
      const index = state.education.findIndex((item) => item.id === id);
      if (index !== -1) {
        state.education[index] = { ...state.education[index], ...data };
      }
    },
    deleteEducation: (state, action) => {
      state.education = state.education.filter((item) => item.id !== action.payload);
    },

    // Experience actions
    addExperience: (state, action) => {
      const newExp = action.payload || {
        id: 'exp-' + Date.now(),
        organization: '',
        jobTitle: '',
        city: '',
        state: '',
        startDate: '',
        endDate: '',
        currentlyWorking: false,
        description: '',
      };
      state.experience.push(newExp);
    },
    updateExperience: (state, action) => {
      const { id, data } = action.payload;
      const index = state.experience.findIndex((item) => item.id === id);
      if (index !== -1) {
        state.experience[index] = { ...state.experience[index], ...data };
      }
    },
    deleteExperience: (state, action) => {
      state.experience = state.experience.filter((item) => item.id !== action.payload);
    },

    // Project actions
    addProject: (state, action) => {
      const newProj = action.payload || {
        id: 'proj-' + Date.now(),
        title: '',
        techStack: '',
        liveLink: '',
        repoLink: '',
        description: '',
      };
      state.projects.push(newProj);
    },
    updateProject: (state, action) => {
      const { id, data } = action.payload;
      const index = state.projects.findIndex((item) => item.id === id);
      if (index !== -1) {
        state.projects[index] = { ...state.projects[index], ...data };
      }
    },
    deleteProject: (state, action) => {
      state.projects = state.projects.filter((item) => item.id !== action.payload);
    },

    // Skill actions
    addSkill: (state, action) => {
      const newSkill = action.payload || {
        id: 'sk-' + Date.now(),
        name: '',
        category: 'Technical',
        level: 'Intermediate',
      };
      state.skills.push(newSkill);
    },
    updateSkill: (state, action) => {
      const { id, data } = action.payload;
      const index = state.skills.findIndex((item) => item.id === id);
      if (index !== -1) {
        state.skills[index] = { ...state.skills[index], ...data };
      }
    },
    deleteSkill: (state, action) => {
      state.skills = state.skills.filter((item) => item.id !== action.payload);
    },

    // Certification actions
    addCertification: (state, action) => {
      const newCert = action.payload || {
        id: 'cert-' + Date.now(),
        name: '',
        issuer: '',
        year: '',
      };
      state.certifications.push(newCert);
    },
    updateCertification: (state, action) => {
      const { id, data } = action.payload;
      const index = state.certifications.findIndex((item) => item.id === id);
      if (index !== -1) {
        state.certifications[index] = { ...state.certifications[index], ...data };
      }
    },
    deleteCertification: (state, action) => {
      state.certifications = state.certifications.filter((item) => item.id !== action.payload);
    },

    // Global reset & loader
    loadSampleData: () => {
      return JSON.parse(JSON.stringify(sampleResume));
    },
    clearAllData: () => {
      return JSON.parse(JSON.stringify(emptyResume));
    },
    loadEntireResume: (state, action) => {
      return { ...action.payload };
    },
  },
});

export const {
  setSkin,
  setThemeColor,
  setFontFamily,
  setSpacing,
  updateContact,
  addEducation,
  updateEducation,
  deleteEducation,
  addExperience,
  updateExperience,
  deleteExperience,
  addProject,
  updateProject,
  deleteProject,
  addSkill,
  updateSkill,
  deleteSkill,
  addCertification,
  updateCertification,
  deleteCertification,
  loadSampleData,
  clearAllData,
  loadEntireResume,
} = resumeSlice.actions;

export default resumeSlice.reducer;
