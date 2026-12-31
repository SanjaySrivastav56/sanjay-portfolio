# My Portfolio Website

This is the code for my personal portfolio. You can see my projects, skills, certificates and resume in one place.

Live website: https://sanjaysrivastav56.github.io/sanjay-portfolio/

![Home page](docs/screenshots/home.jpg)

## Why I made this

I am a final year B.Tech Computer Science student, and I am looking for software, data analyst and machine learning jobs.

A resume is only one page. It cannot show how a project looks or how it works. I made this website so that an interviewer can open one link and see my work with pictures, diagrams and links to the code.

## What is on the website

- A short introduction about me
- Three projects
- The languages and tools I use
- My certificates and achievement
- My resume, which you can view or download
- My email and social links

## Projects

### SpaceRAG

You ask a question about a NASA or ISRO space mission, and it answers from the mission documents. It also shows the document and page number, so you can check the answer yourself. If the documents do not have the answer, it says so.

[Try it](https://spacerag-project.vercel.app) | [Code](https://github.com/SanjaySrivastav56/spacerag)

![SpaceRAG project](docs/screenshots/spacerag.jpg)

### Credit Wise: Loan Approval System

This project predicts if a loan should be approved. I compared three models on 1,000 loan records. Logistic Regression did the best, with 88% accuracy and an F1 score of 0.81.

[Code](https://github.com/SanjaySrivastav56/CredictWise-Loan-System-)

![Credit Wise project](docs/screenshots/credit-wise.jpg)

### AI Neural Style Transfer

You give it a photo and a painting. It redraws your photo in the style of the painting, and you can choose how strong the style should be.

[Code](https://github.com/SanjaySrivastav56/AI-NST-Project)

![Style transfer project](docs/screenshots/style-transfer.jpg)

## On a phone

The website also works on small screens.

<img src="docs/screenshots/phone.jpg" alt="Home page on a phone" width="300">

## Tools used for this website

| Tool | What it does here |
| --- | --- |
| React and TypeScript | Builds the pages |
| Vite | Runs and builds the project |
| Tailwind CSS | Styling |
| GSAP | Scroll animations |
| GitHub Pages | Free hosting |

## How to run it on your computer

You need [Node.js](https://nodejs.org/) installed. Then run these commands in the project folder:

```powershell
npm install
npm run dev
```

Open the link shown in the terminal. It is usually http://localhost:5173.

To check the final version before putting it online:

```powershell
npm run build
npm run preview
```

## Where things are

| File or folder | What is inside |
| --- | --- |
| `src/data.ts` | My details and project text |
| `src/App.tsx` | The page sections |
| `src/components/Loader.tsx` | The loading screen |
| `public/` | Images and resume |
| `.github/workflows/deploy.yml` | Puts the website online |

## How updates go live

When I push a change to the `main` branch, GitHub builds the website and publishes it. I do not have to upload anything by hand.
