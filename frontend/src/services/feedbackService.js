const API_BASE_URL = 'http://localhost:4000/api/feedback';

export const fetchFeedbackLogs = async () => {
  const response = await fetch(API_BASE_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch assessment records');
  }
  return response.json();
};

export const submitFeedbackLog = async (feedbackData) => {
  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(feedbackData),
  });
  
  if (!response.ok) {
    throw new Error('Failed to submit feedback entry');
  }
  return response.json();
};