export const JOB_DESCRIPTIONS = {
  DA: `
Job Title: Senior Data Analyst

Location: Remote

Job Summary:
We are seeking a highly motivated and experienced Senior Data Analyst to join our dynamic team. The ideal candidate will have a passion for data, a knack for problem-solving, and the ability to turn complex data into actionable insights. You will be responsible for analyzing large datasets, creating insightful reports and dashboards, and communicating findings to stakeholders across the company.

Responsibilities:
- Work with stakeholders to identify business requirements and key performance indicators.
- Collect, clean, and preprocess data from various sources.
- Perform exploratory data analysis to identify trends, patterns, and anomalies.
- Develop and maintain dashboards and reports using tools like Tableau and Power BI.
- Apply statistical techniques to analyze data and provide insights.
- Communicate findings and recommendations to both technical and non-technical audiences.

Required Skills:
- 5+ years of experience in data analysis or a related field.
- Proficiency in SQL and experience with relational databases.
- Strong programming skills in Python or R for data manipulation and analysis.
- Expertise in data visualization tools such as Tableau or Power BI.
- Solid understanding of statistical concepts and methods.
- Excellent communication and presentation skills.
`,
  CS: `
Job Title: AI Engineer

Location: San Francisco, CA (Hybrid)

Job Summary:
We are looking for a talented AI Engineer to join our innovative research and development team. You will be at the forefront of building and deploying cutting-edge machine learning models that power our intelligent products. The ideal candidate has a strong background in computer science, deep learning, and software engineering.

Responsibilities:
- Design, train, and deploy machine learning models, particularly in the areas of Natural Language Processing (NLP) and Computer Vision.
- Develop and maintain the MLOps pipeline for model versioning, testing, and deployment.
- Collaborate with software engineers to integrate AI models into our applications.
- Stay up-to-date with the latest advancements in AI/ML and apply them to solve real-world problems.
- Optimize models for performance and scalability.
- Write high-quality, production-ready code.

Required Skills:
- Master's or Ph.D. in Computer Science, AI, or a related field.
- 3+ years of hands-on experience in building and deploying ML models.
- Strong proficiency in Python and deep learning frameworks like TensorFlow or PyTorch.
- Experience with NLP techniques and models (e.g., Transformers, BERT, GPT).
- Familiarity with cloud platforms (GCP, AWS, Azure) and MLOps tools.
- Solid software engineering fundamentals, including data structures, algorithms, and system design.
`
};

export const JOB_DISPLAY_NAMES: Record<keyof typeof JOB_DESCRIPTIONS, string> = {
    DA: 'Data Analyst',
    CS: 'AI Engineer',
};
