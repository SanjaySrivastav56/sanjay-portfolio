export const profile = {
  name: 'Gonugondla Sanjay Srivastav',
  shortName: 'Sanjay Srivastav',
  role: 'Software Engineer | Data Analyst | AI/ML Enthusiast',
  bio: 'Final-year B.Tech Computer Science Engineering student at Jain (Deemed-to-be) University, Bangalore (CGPA 8.37, batch of 2027). I build machine learning pipelines, data analysis dashboards and applied AI tools, and I am looking for software engineering, data analyst and machine learning roles.',
  email: 'sanjaysrivasta86@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sanjay-srivastav-550302291' },
    { label: 'GitHub', href: 'https://github.com/SanjaySrivastav56' },
    { label: 'X', href: 'https://x.com/Srivastavreads' },
  ],
};

export const stack = [
  {
    category: 'Languages',
    items: ['Python', 'SQL', 'C++'],
  },
  {
    category: 'Data & BI',
    items: ['MySQL', 'Power BI', 'DAX', 'Power Query'],
  },
  {
    category: 'Libraries',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
  },
  {
    category: 'Machine Learning',
    items: ['Supervised & unsupervised learning', 'Classification', 'Clustering', 'PCA', 'Neural networks'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'Docker', 'VS Code', 'Jupyter Notebook'],
  },
];

export type Project = {
  title: string;
  period: string;
  summary: string;
  highlights: string[];
  tech: string[];
  repo: string;
  images: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    title: 'Credit Wise: Loan Approval System',
    period: 'January 2026',
    summary:
      'An end-to-end supervised machine learning pipeline that predicts loan approval, covering exploratory analysis, feature engineering and model evaluation.',
    highlights: [
      'Compared K-Nearest Neighbors, Logistic Regression and Naive Bayes classifiers on 1,000 loan records.',
      'Logistic Regression reached 88% accuracy and a 0.81 F1-score on the test data.',
      'Evaluated models with precision, recall and F1.',
    ],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    repo: 'https://github.com/SanjaySrivastav56/CredictWise-Loan-System-',
    images: [
      { src: '/projects/loan-Correlation_HeatMap.png', alt: 'Correlation heat map of loan dataset features' },
      { src: '/projects/loan-Loan_Status_Applicant_Income.png', alt: 'Loan status by applicant income' },
      { src: '/projects/loan-KNN_Classifier_Model.png', alt: 'K-Nearest Neighbors classifier results' },
      { src: '/projects/loan-Logistic_Regression_Model.png', alt: 'Logistic Regression model results' },
    ],
  },
  {
    title: 'AI Neural Style Transfer',
    period: 'Web application',
    summary:
      'A browser-based neural style transfer app that combines the content of one image with the visual style of another using Adaptive Instance Normalization (AdaIN).',
    highlights: [
      'Uses a VGG19-based encoder, an AdaIN feature transformation and a trained decoder.',
      'Lets the user upload a content image and a style image, then adjust style strength.',
      'Runs locally as a Flask web application.',
    ],
    tech: ['Python', 'PyTorch', 'Flask', 'Pillow', 'Torchvision'],
    repo: 'https://github.com/SanjaySrivastav56/AI-NST-Project',
    images: [],
  },
];

export const certifications = [
  { name: 'Accenture Go For Gold Contest', date: 'December 2025' },
  { name: 'Oracle Certified Foundations of Data Platforms', date: 'October 2025' },
  { name: 'SQL Intermediate Level Certificate, HackerRank', date: 'August 2025' },
];

export const achievements = [
  'Selected for Smart India Hackathon (SIH) 2025, Internal Round at Jain University Bangalore.',
];
