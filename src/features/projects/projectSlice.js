import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  addProject,
  deleteProject,
  EditProject,
  fetchOneProject,
  fetchProject,
} from "./projectapi";


const initialState = {
  project: [],
  projectDetail: [],
  updateProject: { id: null, title: "", body: "" },
  loading: false,
  error: null,
};

const isLoading = (state) => {
  state.loading = true;
};
const isError = (state, action) => {
  state.loading = false;
  state.error = action.error.message;
};
export const getProject = createAsyncThunk("project/getProject", async () => {
  return await fetchProject();
});

export const getOneProject = createAsyncThunk(
  "project/getOneProject",
  async (id) => {
    return await fetchOneProject(id);
  },
);

export const removeProject = createAsyncThunk(
  "project/removeProject",
  async (id) => {
    const data = await deleteProject(id);
    return data.status;
  },
);

export const CreateProject = createAsyncThunk(
  "project/CreateProject",
  async (data) => {
    const res = await addProject(data);
    return res.data;
  },
);

export const UpdateProject = createAsyncThunk(
  "project/UpdateProject",
  async({id,data})=>{
    const res = await EditProject(id,data)
    return res
  }
)
const projectReducer = createSlice({
  name: "project",
  initialState,
  reducers: {
    setValues(state, action) {
      const value = [...state.project].find((elm) => elm.id == action.payload);
      state.updateProject.id=value.id
      state.updateProject.title=value.title
      state.updateProject.body=value.body
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProject.pending, isLoading)
      .addCase(getOneProject.pending, isLoading)
      .addCase(removeProject.pending, isLoading)
      .addCase(CreateProject.pending, isLoading)
      .addCase(UpdateProject.pending,isLoading)
      .addCase(getProject.fulfilled, (state, action) => {
        state.loading = false;
        state.project = action.payload;
      })
      .addCase(getOneProject.fulfilled, (state, action) => {
        state.loading = false;
        state.projectDetail = action.payload;
      })
      .addCase(removeProject.fulfilled, (state, action) => {
        const id = action.meta.arg;
        state.project = state.project.filter((elm) => elm.id !== id);
        state.loading = false;
      })
      .addCase(CreateProject.fulfilled, (state, action) => {
        state.project.push(action.payload);
      })
      .addCase(UpdateProject.fulfilled,(state,action)=>{
          const data = state.project.map((elm)=>elm.id==action.payload.id
            ?action.payload
            :elm)
           state.project=data
      })
      .addCase(UpdateProject.rejected,isError)
      .addCase(getProject.rejected, isError)
      .addCase(getOneProject.rejected, isError)
      .addCase(removeProject.rejected, isError)
      .addCase(CreateProject.rejected, isError);
  },
});

export const { setValues } = projectReducer.actions;
export default projectReducer.reducer;
