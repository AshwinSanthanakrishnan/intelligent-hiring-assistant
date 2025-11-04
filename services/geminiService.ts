
import { GoogleGenAI, Type } from '@google/genai';
import type { Candidate, GeminiResponse } from '../types';

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    jobSkills: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of key skills extracted from the job description.",
    },
    candidatesAnalysis: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          candidateName: {
            type: Type.STRING,
            description: "The name of the candidate.",
          },
          summary: {
            type: Type.STRING,
            description: "A one-paragraph summary of the candidate's CV, highlighting key strengths and experience relevant to the job.",
          },
          extractedSkills: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of skills extracted from the candidate's CV.",
          },
          matchScore: {
            type: Type.NUMBER,
            description: "The calculated skill match score as a percentage (0-100), rounded to the nearest integer.",
          },
        },
        required: ["candidateName", "summary", "extractedSkills", "matchScore"],
      },
      description: "An array containing the analysis for each candidate.",
    },
    finalReport: {
      type: Type.STRING,
      description: "A comprehensive summary report for the hiring manager, formatted in Markdown. It should rank candidates and provide a brief justification for each, concluding with a recommendation.",
    },
  },
  required: ["jobSkills", "candidatesAnalysis", "finalReport"],
};

export const analyzeHiringData = async (jobDescription: string, candidates: Candidate[]): Promise<GeminiResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const candidateText = candidates.map(c => 
    `---
Candidate Name: ${c.name}
CV:
${c.cv}
---`
  ).join('\n\n');

  const prompt = `
You are an expert HR assistant AI. Your task is to analyze a job description and a list of candidate CVs to help a hiring manager make an informed decision.

**Job Description:**
${jobDescription}

**Candidates:**
${candidateText}

**Instructions:**
1.  **Extract Skills from Job Description:** Identify and list all the key technical and soft skills required for the job.
2.  **Analyze Each Candidate:** For each candidate provided, perform the following:
    a. **Extract Skills:** Identify the skills mentioned in their CV.
    b. **Summarize CV:** Write a concise, one-paragraph summary of their experience and qualifications, tailored to the job description.
    c. **Calculate Match Score:** Compare the candidate's skills with the required job skills. Calculate a match score as a percentage ( (number of matched skills / number of required skills) * 100 ). Round to the nearest integer.
3.  **Generate Final Report:** After analyzing all candidates, write a summary report for the hiring manager in Markdown format. The report should:
    a. Briefly state the purpose of the analysis.
    b. Rank the candidates from highest to lowest match score.
    c. For each candidate, provide their name, match score, and a brief justification for their ranking based on their summary and skills.
    d. Conclude with a recommendation for the top 1-2 candidates to interview.

**Output Format:**
Provide your response ONLY in the specified JSON format. Do not include any other text or markdown formatting outside of the JSON structure.
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.2,
      },
    });

    const jsonString = response.text.trim();
    const parsedResponse: GeminiResponse = JSON.parse(jsonString);
    return parsedResponse;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get a valid response from the AI model.");
  }
};
