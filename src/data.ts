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
  { category: 'Languages', items: ['Python', 'SQL', 'C++'] },
  { category: 'Data & BI', items: ['MySQL', 'Power BI', 'DAX', 'Power Query'] },
  { category: 'Libraries', items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Scikit-learn'] },
  { category: 'Machine Learning', items: ['Supervised & unsupervised learning', 'Classification', 'Clustering', 'PCA', 'Neural networks'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'Docker', 'VS Code', 'Jupyter Notebook'] },
];

export type Metric = { label: string; value: string };
export type ModelScore = { name: string; value: number; display: string };

export type Project = {
  title: string;
  summary: string;
  highlights: string[];
  tech: string[];
  repo: string;
  metrics?: Metric[];
  comparison?: { caption: string; models: ModelScore[] };
  pipeline?: string[];
  flows?: { label: string; steps: string[] }[];
  image?: { src: string; alt: string; width: number; height: number };
  liveUrl?: string;
  banner?: { src: string; alt: string; width: number; height: number; caption: string };
  diagram?: { src: string; alt: string; width: number; height: number };
};

export const projects: Project[] = [
  {
    title: 'SpaceRAG: RAG Implementation from Scratch',
    summary:
      'A space mission research assistant that answers questions from NASA and ISRO documents with document and page citations, running locally on a small Ollama model.',
    highlights: [
      'Built the retrieval pipeline without LangChain or LlamaIndex: PDF text extraction, overlapping chunks, embeddings and cosine similarity search in NumPy.',
      'Checks citations, numbers and wording before showing an answer, and says when the documents do not contain it.',
      'Splits NASA against ISRO comparisons into one question per agency and needs evidence for both.',
    ],
    tech: ['Python', 'Streamlit', 'Ollama', 'qwen2.5:1.5b', 'bge-small embeddings', 'NumPy', 'PyMuPDF'],
    flows: [
      {
        label: 'Indexing the documents',
        steps: ['PDF', 'PyMuPDF text with page numbers', 'Cleaning', 'Overlapping chunks', 'bge-small embeddings', 'NumPy index'],
      },
      {
        label: 'Answering a question',
        steps: ['Question', 'Cosine similarity search', 'Similarity threshold', 'Ollama answers from passages', 'Citation, numbers and words check', 'Answer with page citations'],
      },
    ],
    banner: {
      src: 'projects/mars-perseverance.jpg',
      alt: 'Perseverance rover on Mars with the Ingenuity helicopter behind it',
      width: 1600,
      height: 733,
      caption: 'Perseverance rover and Ingenuity helicopter on Mars. Image: NASA/JPL-Caltech/MSSS',
    },
    image: { src: 'projects/spacerag.jpg', alt: 'SpaceRAG app showing the question box and example questions', width: 1250, height: 771 },
    liveUrl: 'https://sanjaysrivastav56.github.io/spacerag/?v=3',
    repo: 'https://github.com/SanjaySrivastav56/spacerag',
  },
  {
    title: 'Credit Wise: Loan Approval System',
    summary:
      'An end-to-end supervised machine learning pipeline that predicts loan approval, covering exploratory analysis, feature engineering and model evaluation.',
    highlights: [
      'Compared K-Nearest Neighbors, Logistic Regression and Naive Bayes classifiers on a 1,000-record loan dataset.',
      'Logistic Regression was the strongest model: 88% accuracy and a 0.81 F1-score on a held-out test set.',
      'Evaluated every model with precision, recall, F1 and confusion matrices.',
    ],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    repo: 'https://github.com/SanjaySrivastav56/CredictWise-Loan-System-',
    diagram: {
      src: 'projects/loan-workflow.svg',
      alt: 'Workflow from loan data through cleaning, encoding, splitting and scaling to three models, with Logistic Regression selected',
      width: 1000,
      height: 604,
    },
    metrics: [
      { label: 'Best accuracy', value: '88%' },
      { label: 'F1 score', value: '0.81' },
      { label: 'Models compared', value: '3' },
      { label: 'Loan records', value: '1,000' },
    ],
    comparison: {
      caption: 'Test accuracy by model',
      models: [
        { name: 'Logistic Regression', value: 88, display: '88%' },
        { name: 'K-Nearest Neighbors', value: 76.5, display: '76.5%' },
      ],
    },
  },
  {
    title: 'AI Neural Style Transfer',
    summary:
      'A browser-based neural style transfer app that combines the content of one image with the visual style of another using Adaptive Instance Normalization (AdaIN).',
    highlights: [
      'Uses a VGG19-based encoder, an AdaIN feature transformation and a trained decoder.',
      'Lets the user upload a content image and a style image, then adjust style strength from 0 to 1.',
      'Served as a Flask web application with an image preview and downloadable result.',
    ],
    tech: ['Python', 'PyTorch', 'Flask', 'Pillow', 'Torchvision'],
    repo: 'https://github.com/SanjaySrivastav56/AI-NST-Project',
    image: { src: 'projects/style-transfer.jpg', alt: 'Style transfer result: a content image and a style image combined into the output image', width: 1185, height: 472 },
    pipeline: ['Content + style images', 'VGG19 encoder', 'AdaIN feature blend', 'Trained decoder', 'Stylized image'],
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
