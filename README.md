# Intelligent Hiring Assistant

This is a simple but powerful tool designed to help hiring managers and recruiters make faster, data-driven decisions. Using the power of AI, this application analyzes candidate CVs (resumes) against a job description to rank candidates, summarize their qualifications, and generate a final hiring report.

##  Features

- **Use Pre-built or Custom Job Descriptions**: Get started quickly with templates for a Data Analyst or AI Engineer, or paste in your own custom job description.
- **PDF CV Upload**: Easily add multiple candidates by uploading their resumes in `.pdf` format.
- **AI-Powered Analysis**: With a single click, the AI analyzes all the information to identify key skills and assess each candidate.
- **Candidate Ranking**: See a clear, ranked list of candidates with a "match score" percentage, helping you focus on the best fits first.
- **In-Depth Summaries**: Expand any candidate's card to view an AI-generated summary and a detailed breakdown of their skills.
- **Comprehensive Hiring Report**: Receive a final report that summarizes the findings and recommends the top candidates to interview.

##  Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager
- A Google Gemini API Key

### Running the Project Locally

#### Recommended Method (Using Vite)

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Create Environment File:**
    In the root directory, create a `.env` file and add your API key:
    ```
    GEMINI_API_KEY=your_api_key_here
    ```
    **Important**: The `.env` file is already in `.gitignore` to prevent accidentally committing your API key.

3.  **Start the Development Server:**
    ```bash
    npm run dev
    ```

4.  **View the App:**
    Open your browser and navigate to `http://localhost:3000`

#### Alternative Method (Static HTML)

If you prefer not to use npm/Vite, you can also run this as a static site:

1.  **Create an API Key File:**
    In the root directory, create a file named `env.js` with:
    ```javascript
    window.process = {
      env: {
        API_KEY: "YOUR_API_KEY_HERE"
      }
    };
    ```

2.  **Serve the Project:**
    You cannot open `index.html` directly due to CORS restrictions. Use one of these:
    - **Python**: `python -m http.server`
    - **Node.js**: Install `serve` globally (`npm install -g serve`) then run `serve`
    
3.  **View the App:**
    Open the URL provided by your server (typically `http://localhost:8000` or `http://localhost:3000`)
