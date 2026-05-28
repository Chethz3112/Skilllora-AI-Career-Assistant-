const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000/api/v1";

async function request(endpoint, method = "GET", body = null, token = null) {
  const headers = {
    "Content-Type": "application/json"
  };
  
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  
  const config = {
    method,
    headers
  };
  
  if (body) {
    config.body = JSON.stringify(body);
  }
  
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, config);
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.detail || `HTTP Error ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    console.error(`API Request failed on ${endpoint}:`, error.message);
    throw error;
  }
}

export const api = {
  // Resume Analyzer Agent
  async analyzeResume(resumeText, targetRole, token) {
    return request("/resume/analyze", "POST", { resume_text: resumeText, target_role: targetRole }, token);
  },
  
  async getRoleFit(resumeText, token) {
    return request("/resume/rolefit", "POST", { resume_text: resumeText }, token);
  },
  
  async roastResume(resumeText, targetRole, token) {
    return request("/resume/roast", "POST", { resume_text: resumeText, target_role: targetRole }, token);
  },
  
  // ATS Scoring Agent
  async scoreResume(resumeText, targetRole, token) {
    return request("/ats/score", "POST", { resume_text: resumeText, target_role: targetRole }, token);
  },
  
  async matchJD(jdText, resumeText, token) {
    return request("/ats/match", "POST", { jd_text: jdText, resume_text: resumeText }, token);
  },
  
  // Career Roadmap Agent
  async generateRoadmap(careerGoal, token) {
    return request("/roadmap/generate", "POST", { career_goal: careerGoal }, token);
  },
  
  // Interview Preparation Agent
  async getQuestion(role, typeName, forceNew = false, count = 1, token) {
    return request("/interview/question", "POST", { role, type_name: typeName, force_new: forceNew, count }, token);
  },
  
  async evaluateAnswer(question, answer, role, typeName, token) {
    return request("/interview/evaluate", "POST", { question, answer, role, type_name: typeName }, token);
  },
  
  async getTips(question, role, typeName, token) {
    return request("/interview/tips", "POST", { question, role, type_name: typeName }, token);
  },
  
  // Job Recommendation Agent
  async recommendJobs(skills, location = "India", token) {
    return request("/jobs/recommend", "POST", { skills, location }, token);
  },
  
  // LinkedIn Content Agent
  async generateLinkedInPost(postType, details, tone, token) {
    return request("/linkedin/generate", "POST", { post_type: postType, details, tone }, token);
  },
  
  // GitHub Analyzer Agent
  async analyzeGitHub(username, token) {
    return request(`/github/analyze/${username}`, "GET", null, token);
  },
  
  // Saved History Database (Firebase + FastAPI local save)
  async saveReport(uid, reportType, title, content, token) {
    return request("/auth/save-report", "POST", { uid, report_type: reportType, title, content }, token);
  },
  
  async getReports(uid, token) {
    return request(`/auth/get-reports/${uid}`, "GET", null, token);
  }
};
