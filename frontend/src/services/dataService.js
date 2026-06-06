import api from './api';

export const authService = {
  login: async (email, password) => {
    const formData = new FormData();
    formData.append('username', email);
    formData.append('password', password);
    const response = await api.post('/login/access-token', formData);
    return response.data;
  },
  getCurrentUser: async () => {
    const response = await api.get('/users/me');
    return response.data;
  },
};

export const schoolService = {
  getSchools: async () => {
    const response = await api.get('/schools/');
    return response.data;
  },
  createSchool: async (schoolData) => {
    const response = await api.post('/schools/', schoolData);
    return response.data;
  },
};

export const teacherService = {
  getTeachers: async () => {
    const response = await api.get('/teachers');
    return response.data;
  },
  createTeacher: async (teacherData) => {
    const response = await api.post('/teachers', teacherData);
    return response.data;
  },
};

export const salaryService = {
  getSalaries: async () => {
    const response = await api.get('/salaries');
    return response.data;
  },
  recordSalary: async (salaryData) => {
    const response = await api.post('/salaries', salaryData);
    return response.data;
  },
};

export const dashboardService = {
  getMinistryDashboard: async () => {
    const response = await api.get('/ministry-dashboard');
    return response.data;
  },
  getSchoolDashboard: async () => {
    const response = await api.get('/school-dashboard');
    return response.data;
  },
};
