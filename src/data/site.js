// Everything on the site that is not a publication or a news item lives here.
// Edit this file to update the website; the pages read from it.

export const profile = {
  name: "Anurag Tiwari",
  motto: "The art of intelligence lies in finding simplicity within complexity.",
  title: "Assistant Professor, Computer Science and Engineering",
  institution: "South Asian University, New Delhi",
  lede: "I develop advanced machine learning and neural representation learning methods for complex, high-dimensional biological data, with a particular focus on brain signals, medical imaging, and omics. My research emphasises methodological innovation, robust computational modelling, interpretability, and generalisation across unseen subjects and independent clinical cohorts.",
  emails: ["anuragtiwari@sau.int", "anuragtiwari.rs.cse17@itbhu.ac.in"],
  address: ["Department of Computer Science and Engineering", "South Asian University, Maidan Garhi", "New Delhi 110068, India"],
  scholar: "https://scholar.google.com/citations?user=HLtrjaMAAAAJ&hl=en",
  orcid: "https://orcid.org/0000-0001-6816-0113",
  github: "https://github.com/anuragtiwari575",
  // Put the PDF at public/files/anurag-tiwari-cv.pdf and set this to "files/anurag-tiwari-cv.pdf"
  cvPdf: null,
  metrics: "Cited 545 times on Google Scholar (June 2026), h-index 9, i10-index 9."
};

// Visitor and download counter. Paste the address of the Firebase Realtime Database here, for example
// "https://my-site-default-rtdb.asia-southeast1.firebasedatabase.app". Setup steps: COUNTER.md.
// While it is null, nothing is counted and no numbers are shown.
export const counter = { database: "https://anurag-website-a3285-default-rtdb.asia-southeast1.firebasedatabase.app" };

export const bio = [
  "I am an Assistant Professor in the Department of Computer Science and Engineering at South Asian University, New Delhi. Before joining SAU in May 2026, I taught at Thapar Institute of Engineering and Technology, Patiala, and at VIT Bhopal University.",
  "I completed my PhD in Computer Science and Engineering at IIT (BHU) Varanasi, where I worked on channel and feature selection for non-invasive brain–computer interfaces. My research now covers sequential modelling of neural time series (EEG, iEEG, sEMG), representation learning, medical imaging (MRI and CT) and multi-omics data.",
  "A recurring theme is evaluation that can be trusted: subject-level validation, auditing medical-imaging benchmarks for patient-level leakage, and testing whether learned representations stay stable under perturbation."
];

// Research focus: shown as cards on the homepage.
export const focus = [
  { title: "Motor Imagery and Visual Imagery", text: "Investigating neural activity patterns and developing decoding methods for brain–computer interface applications." },
  { title: "Neural Representation Learning", text: "Learning meaningful and discriminative representations from complex neural signals and multimodal brain data." },
  { title: "Neural Signal Decoding", text: "Developing computational approaches for understanding and interpreting brain activity." },
  { title: "Epilepsy and Seizure Dynamics", text: "Computational characterisation of epileptic activity, seizure patterns, and interictal neural biomarkers." },
  { title: "Presurgical Neuroimaging", text: "Identifying imaging patterns and biomarkers to support seizure localisation, epileptogenic zone characterisation, and presurgical evaluation." },
  { title: "Postsurgical Outcome Assessment", text: "Investigating imaging and neural patterns associated with surgical outcomes and seizure recurrence." }
];

export const openScience = "I strive to make my research code openly available and reusable, enabling fellow researchers and developers to build upon existing methods and contribute to the development of more effective medical and clinical systems.";

// key must match a theme key in publications.js
export const research = [
  { key: "signals", short: "Models for EEG, iEEG and sEMG that hold up across people.",
    text: "EEG, iEEG and sEMG are noisy, non-stationary and different for every person. I build spatiotemporal and representation-learning models for motor imagery, inner speech and gesture recognition, and test whether what they learn stays stable when the signal is perturbed." },
  { key: "evaluation", short: "Checks that catch leakage and inflated benchmark numbers.",
    text: "A model that recognises the patient rather than the disease looks excellent on a benchmark. I design the checks that catch this: leave-one-subject-out validation, patient-level leakage audits, and bootstrap and permutation comparisons." },
  { key: "optimization", short: "Choosing the few channels and features that matter.",
    text: "Most electrodes and most features add noise. My PhD at IIT (BHU) treated channel and feature selection as a combinatorial search, using binary butterfly, firefly and Jaya optimisers together with information-theoretic criteria." },
  { key: "imaging", short: "CT and MRI reconstruction and small-data classification.",
    text: "Sparse-view CT reconstruction, physics-guided MRI reconstruction, and classification on small, imbalanced clinical datasets such as brain MRI in Wilson’s disease." },
  { key: "biology", short: "Gene expression and multi-omics learning.",
    text: "Gene-expression meta-analysis, a review of the genetics of Wilson’s disease, and multi-omics learning for plant protein structure prediction. This is where I am taking statistical learning next: careful inference that generalises across cohorts." }
];

export const experience = [
  { when: "2026 – now", what: "Assistant Professor, Computer Science and Engineering", where: "South Asian University, New Delhi" },
  { when: "2022 – 2026", what: "Assistant Professor", where: "Thapar Institute of Engineering and Technology, Patiala" },
  { when: "2022", what: "Assistant Professor", where: "VIT Bhopal University" },
  { when: "2018 – 2022", what: "Doctoral researcher", where: "IIT (BHU) Varanasi" },
  { when: "2014 – 2016", what: "Research assistant", where: "IIIT Allahabad" }
];

export const education = [
  { when: "2018 – 2024", what: "PhD, Computer Science and Engineering", where: "IIT (BHU) Varanasi", note: "Thesis: Performance improvement in non-invasive brain–computer interfaces using combinatorial search space optimisation and machine learning. Defended March 2024." },
  { when: "2014 – 2016", what: "MTech, Computer Science and Engineering", where: "IIIT Allahabad", note: "GATE scholarship." },
  { when: "2007 – 2011", what: "BTech, Information Technology", where: "Uttar Pradesh Technical University" }
];

export const skills = [
  { area: "Statistical learning", items: "Supervised and representation learning, feature selection, calibration, uncertainty-aware modelling, robustness analysis" },
  { area: "Evaluation", items: "Leave-one-subject-out validation, patient-level leakage auditing, bootstrap and permutation tests" },
  { area: "Sequential data", items: "EEG, iEEG, LFP and sEMG; multivariate EMD, dynamic mode decomposition, singular spectrum decomposition" },
  { area: "Optimisation", items: "Combinatorial, multiobjective and metaheuristic search (butterfly, firefly, Jaya)" },
  { area: "Software", items: "Python, R, MATLAB; PyTorch, TensorFlow/Keras, JAX; MNE-Python, EEGLAB" }
];

export const awards = [
  "Best Paper Award, ICVGIP 2026, Kolkata, for PW-STAD (with S. Tiwari and M. Khurana)",
  "Best Paper Award, International Conference on Computer, Communication and Computational Sciences, Thailand, 2018",
  "Travel grant, IEEE/RSJ IROS, Macau, 2019",
  "GATE scholarship, 2014 – 2016"
];

// Teaching and Group appear in the menu only once these lists have entries.
// teaching: one entry per institution, in the order shown. Pages are made from it:
//   /teaching/  ->  /teaching/<slug>/  ->  /teaching/<slug>/<course code>/
// Institution: slug (used in the address), name, place, when, courses.
// Course: course is required, and code or slug (used in the address and as the folder name). about: one sentence. units: one line per unit or module, in order.
// For a school or workshop, name the folders by date (2026-12-28/) and give units as { "2026-12-28": "..." }.
// Files: put them in public/files/teaching/<slug>/<code>/Unit 1/, Unit 2/ and so on (or Module 1/). Every file there
// appears on the course page at the next build. Anything placed there is public.
export const teaching = [
  {
    slug: "thapar",
    name: "Thapar Institute of Engineering and Technology",
    place: "Patiala",
    when: "2022 – 2026",
    courses: [
      {
        code: "UCS548",
        course: "Foundation of Data Science",
        about: "Data science with R, from the first line of code to cleaning, charts and larger data.",
        units: [
          "From raw facts to decisions that people can trust",
          "From the first line to your own tested functions",
          "From a messy file to a table that you can trust",
          "Charts that are true, clear and worth a second look",
          "From one correlation to a cluster of machines"
        ]
      },
      {
        code: "UCS551",
        course: "Accelerated Data Science",
        about: "The data science workflow in Python, and how a GPU makes it faster with RAPIDS.",
        units: [
          "Fundamentals of data science, GPU acceleration, the RAPIDS framework",
          "Collecting data, scraping data, popular scraping libraries, data annotation",
          "ETL, cleaning, OpenRefine and Wrangler, feature selection, PCA",
          "Linear models, validation, trees, forests, boosting, K-NN, and the GPU",
          "K-means, trees of groups, density, PCA, t-SNE, UMAP, and how to check the result",
          "Store graphs, find power laws, centralities, PageRank, explore, and run it on a GPU",
          "Neuron, perceptron, deep networks, batch norm, tuning, activation, metrics, optimization, regularization"
        ]
      },
      {
        code: "UCS748",
        course: "Generative AI",
        about: "How models write text, draw pictures and work with sound, and how to use and test them.",
        units: [
          "What it means, what it can do, and which tools to use",
          "How a large language model is built, trained and adapted",
          "From probabilities to good sentences, and how to measure them",
          "Pictures as sentences: GANs, token models and diffusion, built, tuned and measured",
          "One system that reads, sees, hears, speaks and draws",
          "How to say what you want, and how to prove that it works"
        ]
      },
      {
        code: "UCS749",
        course: "Speech Processing and Synthesis",
        about: "Speech recognition, speech applications and synthetic voices, up to a deployed assistant.",
        units: [
          "How does a machine hear, understand and answer?",
          "From statistics to the first neural networks",
          "From CTC to language models",
          "Commands, noise, voice activity, speakers",
          "Text normalisation, mel generators, vocoders",
          "Jarvis is called Riva now: services, dialog manager, deployment"
        ]
      },
      {
        code: "UML501",
        course: "Machine Learning",
        about: "The main methods of machine learning, from preparing data to neural networks.",
        units: [
          "When does a program really learn?",
          "From a raw file to a table that can teach a model",
          "Predict a number, and say how sure you are",
          "Which one is it, and how sure are we?",
          "Find groups when nobody gives names",
          "If this, then often that",
          "Many small sums and one bend"
        ]
      }
    ]
  },
  {
    slug: "sau",
    name: "South Asian University",
    place: "New Delhi",
    when: "2026 – now",
    courses: [
      {
        slug: "winter-school-2027",
        course: "Winter School 2027",
        about: "Foundations of Data Science and Intelligent Analytics. The material of each session, by date.",
        units: {
          "2026-12-28": "Lecture 1, a practice set of twelve case studies, and a brainstorming session on the confusion matrix",
          "2026-12-29": "Lecture 2: how Python works inside, with a practice notebook, data structure programs, and a practice exercise of 25 questions. Try the questions first, then open the solutions",
          "2027-01-02": "A visual guide to 100 chart types: what each one shows, when to use it, what to watch out for, and the Python code"
        },
        // Links shown after the files of a session, for example a recording that is too large for this repository.
        links: {
          "2026-12-29": [{ label: "Class recording", type: "Video", href: "https://drive.google.com/file/d/1qLVtYNa0-9HH3S_WHlqqaIEieA-m-uhL/view" }],
          "2026-12-30": [{ label: "Class recording", type: "Video", href: "https://drive.google.com/file/d/1mKJstB9Bm5PrkbPeyIK9iCPX44YijCvi/view" }],
          "2026-12-31": [{ label: "Class recording", type: "Video", href: "https://drive.google.com/file/d/11-Zk_LI0J-6IoF6_WyTtjy30n0zCxh5i/view" }],
          "2027-01-01": [{ label: "Class recording", type: "Video", href: "https://drive.google.com/file/d/16DPy6HbTm2QRiduylsu6bc--ZnVfaboa/view" }]
        }
      },
      {
        code: "CSE304",
        course: "Full Stack Development",
        about: "From the first web page to a complete application: JavaScript, Node.js, databases and deployment.",
        units: [
          "How the web works, and how to build pages that people enjoy using",
          "Waiting without blocking, code in modules, and real data from a server",
          "Your own server: routes, REST, clean layers, errors, configuration and login",
          "Data that stay: MySQL, MongoDB, good design, and the way from the form to the disk",
          "From the first idea to an address that everybody can open"
        ]
      },
      {
        code: "CSE-504",
        course: "Full Stack Development",
        about: "Building web APIs: REST services, databases, authentication and security, documentation and deployment.",
        units: [
          "How programs talk to each other",
          "From an empty folder to a tested API",
          "From an array in memory to a real database",
          "Who are you, and may you do this?",
          "Describe it, pack it, put it online"
        ]
      }
    ]
  }
];
// students: { name: "", degree: "PhD", topic: "", since: 2026, status: "current" | "alumni", link: optional }
export const students = [];
// PhD recruitment notice on the Home and Contact pages. Set active: false to hide it.
export const recruiting = {
  active: true,
  scheme: "Visvesvaraya Scheme 2026",
  link: "https://admissions.sau.int/computer-science/",
  email: "anuragtiwari@sau.int"
};
// Prospective Students page. Edit freely; nothing here mentions a lab, funding or compute.
export const lookingFor = [
  "Comfortable with Python and PyTorch, and willing to read and reproduce papers.",
  "Solid basics in linear algebra, probability and signal or image processing.",
  "Curious about the brain or medical imaging; prior experience is a plus, not a requirement.",
  "Patient with careful evaluation: subject-wise splits, multiple seeds, honest reporting."
];

export const howWeWork = [
  "Regular one-to-one meetings with clear, written goals for each week.",
  "Every project is planned from the start towards a strong peer-reviewed venue.",
  "Students are co-authors on the papers they contribute to.",
  "Code is released openly with each paper, so your work is visible and reusable."
];

// Draft research problems for students. Review before publishing.
export const openProblems = [
  { title: "Decoding imagined movement and imagery for a new person",
    text: "Brain–computer interface decoders usually need recalibration for every user. Build motor and visual imagery decoders that transfer to an unseen subject with little or no calibration data.",
    skills: "EEG processing, PyTorch, domain adaptation" },
  { title: "Self-supervised representations of brain signals",
    text: "Learn general-purpose representations from unlabelled EEG across datasets, and test whether they stay stable under noise, channel loss and new recording setups.",
    skills: "Self-supervised learning, time-series models" },
  { title: "Seizure dynamics and interictal biomarkers",
    text: "Characterise epileptic activity between seizures, and find markers that predict where and when seizures arise.",
    skills: "Signal processing, sequence models, statistics" },
  { title: "Presurgical neuroimaging for epilepsy",
    text: "Use MRI to help localise the epileptogenic zone and support presurgical evaluation, with models that explain what they rely on.",
    skills: "Medical image analysis, 3D CNNs / transformers" },
  { title: "Predicting outcome after epilepsy surgery",
    text: "Combine imaging and neural signals to estimate the chance of seizure freedom or recurrence after surgery.",
    skills: "Multimodal learning, survival or risk models" },
  { title: "Evaluation you can trust in medical AI",
    text: "Measure how much patient identity leaks into learned medical-image representations, and design evaluation protocols that catch inflated benchmark results.",
    skills: "Representation learning, careful experimental design" }
];

export const applySteps = [
  "Read the research focus and the open problems on this page, and pick the one that interests you most.",
  "Read one of my papers and note one thing you would test or improve.",
  "Email your CV and a one-page research statement covering both points to the address below, with the subject line in the form “Prospective student – <problem title>”."
];

export const faq = [
  { q: "I have not done research before. Can I still apply?", a: "Yes. A careful reading of one paper and a clear statement of what you would try next matter more than prior publications." },
  { q: "Which positions are open right now?", a: "PhD positions under the Visvesvaraya Scheme 2026, as described in the notice above." },
  { q: "Will I get a reply?", a: "I read every application. Applications that follow the steps on this page get priority." }
];
export const openings = "I am glad to hear from students who want to do a PhD or a project in any of the research areas, and from researchers interested in collaborating. If you are a student, please attach your CV and say which theme interests you and why.";
