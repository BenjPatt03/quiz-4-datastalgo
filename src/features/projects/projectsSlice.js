import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { getProjects } from '../../api/projectsApi';
import { canViewProject } from '../../utils/rbac';

export const fetchProjects = createAsyncThunk('projects/fetchProjects', async () => {
  const projects = await getProjects();
  return projects;
});

const initialState = {
  projects: [],
  selectedProject: null,
  status: 'idle',
  error: null,
};

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    clearSelectedProject: (state) => {
      state.selectedProject = null;
    },
    selectProjectById: (state, action) => {
      const projectId = action.payload;
      state.selectedProject = state.projects.find((p) => p.id === projectId) || null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.projects = action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error?.message || 'Failed to load projects';
      });
  },
});

export const { clearSelectedProject, selectProjectById } = projectsSlice.actions;

export const selectProjectsState = (state) => state.projects;
export const selectAllProjects = (state) => state.projects.projects;
export const selectProjectsStatus = (state) => state.projects.status;
export const selectProjectsError = (state) => state.projects.error;
export const selectSelectedProject = (state) => state.projects.selectedProject;

export const makeSelectProjectById = () =>
  createSelector([selectAllProjects, (_, projectId) => projectId], (projects, projectId) =>
    projects.find((p) => p.id === projectId) || null
  );

export const selectVisibleProjects = createSelector(
  [
    selectAllProjects,
    (state) => state.auth.role,
    (state) => state.auth.currentUser,
  ],
  (projects, role, user) => {
    if (!role || !user) return [];
    return projects.filter((project) => canViewProject({ role, project, user }));
  }
);

export default projectsSlice.reducer;
