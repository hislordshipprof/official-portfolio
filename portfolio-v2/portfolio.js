// Shared by the gallery, résumé timeline and Mini Ben's local search index.
export const projects = [
  {id:'opsly', name:'OPSLY', categories:['Agentic AI','AI/ML','Full stack'], image:'opsly', stack:['Gemini Live','NestJS','PostgreSQL','Pub/Sub','Socket.IO','React'], summary:'A tenant reports a maintenance issue by voice. Property managers follow its progress through an event-driven dispatch system.', detail:'Built for the Google Gemini Hackathon. Agent actions run through authenticated NestJS endpoints with an audit trail. Simulated manager decision time fell by 60%.'},
  {id:'callsphere', name:'CallSphere', categories:['Agentic AI','AI/ML','Full stack'], image:'callsphere', stack:['LangGraph','NestJS','Redis','PostgreSQL','pgvector','WebSockets','React'], summary:'A dispatch agent pairs deliveries with drivers using proximity and SLA priority. A live map follows each shipment.', detail:'The project supported 50+ concurrent shipments with sub-500 ms map refreshes and reduced manual dispatch time by 55%.', repo:'-MultiAgentPlatform'},
  {id:'agentic-map', name:'Agentic Mobile Map', categories:['Mobile','Agentic AI','AI/ML'], image:'agentic-map', stack:['React Native','OpenAI','NestJS','PostgreSQL','Google Maps'], summary:'Describe a multi-stop trip in plain language, see it on a map and refine the route in conversation.', detail:'A stateful NestJS backend stores trip context in PostgreSQL. The pipeline parses intent and returns optimized Google Maps sequences in under 800 ms.', repo:'Agentic_Map_ReactNative_Expo'},
  {id:'terraguard', name:'TerraGuard', categories:['Infrastructure','AI/ML'], stack:['Terraform','AWS','LangChain','LlamaIndex','RAG'], summary:'An infrastructure-as-code assistant that retrieves AWS resource schemas and CIS guidance to draft Terraform.', detail:'A vector knowledge base supplies Terraform schemas and structured security rules as context for the generator.'},
  {id:'resume-ai', name:'Resume AI', categories:['AI/ML','Full stack'], image:'resume', stack:['FastAPI','React','TypeScript','PostgreSQL','OpenAI'], summary:'Compare a résumé with a job description, identify missing skills and tailor the draft.',repo:'resume-ai-optimizer'},
  {id:'intervuai', name:'IntervuAI', categories:['Mobile','AI/ML'], image:'intervu', stack:['React Native','Expo','Vapi','Gemini','Firebase'], summary:'Practice a spoken job interview and receive feedback and a transcript of the session.',repo:'ReactNative_AI_Interview_App'},
  {id:'uber', name:'Full-Stack Uber Clone', categories:['Mobile','Full stack'], image:'uber', stack:['React Native','Google Maps','Stripe','PostgreSQL'], summary:'Book a ride, follow live GPS updates and complete payment in a mobile application.',repo:'ReactNative_UberClone'},
  {id:'movie', name:'Movie Finder', categories:['Mobile'], image:'movie', stack:['React Native','Appwrite','TypeScript'], summary:'Search for films and explore a popularity ranking that responds to user searches.',repo:'ReactNativeMovieApp'},
  {id:'students', name:'Student Management System', categories:['Full stack','Web app'], image:'students', stack:['Django','React','PostgreSQL'], summary:'Manage student records, track attendance and review academic performance by role.',repo:'hislordshipprof-student_management_app-'},
  {id:'blockchain', name:'Blockchain Web Application', categories:['Web app'], image:'crypto', stack:['Next.js','Web3.js','MetaMask'], summary:'Connect a wallet, authenticate and manage cryptocurrency transactions.',repo:'Blockchain'},
  {id:'fitness', name:'React Fitness Training App', categories:['Web app'], image:'fitness', stack:['React','Exercise API','CSS'], summary:'Browse exercise routines by category and find training recommendations.',repo:'React-Fitness-App'},
  {id:'nft', name:'NFT Marketplace', categories:['Mobile'], image:'nft', stack:['React Native','Expo','Web3'], summary:'A cross-platform marketplace for browsing, buying and selling digital collectibles.',repo:'React-native-NFT-APP'},
  {id:'hpal', name:'Hpal Real Estate', categories:['Web app'], image:'real-estate', stack:['React','MongoDB','REST APIs'], summary:'Filter property listings, preview rentals and explore rental analytics.',repo:'Hpal-RealEstate'}
];

export const roles = [
  {id:'lynton',name:'Lynton Web LLC',role:'Senior AI Full-Stack Engineer',dates:'Jun 2026 — Present',stack:['TypeScript','Node.js','Astro','Claude API','CI','Cloudflare','Sveltia CMS'],bullets:[
    'Built Lynton Agent CRM and the dashboards for natural-language CRM and CMS workflows, including SEO, analytics and monitoring.',
    'Handle Cloudflare hosting and deployment for client projects, configure and transfer domains, and set up Sveltia CMS for WordPress or HubSpot migrations to Astro.',
    'Architected a HubSpot-to-Astro migration platform across three repositories and converted four enterprise client sites across six domains.',
    'Paired a deterministic HubL transpiler with a bounded Claude API tier. Across 243 converted modules, 74% were production-ready.',
    'Isolated tenant overrides and enforced module boundaries with 35 verification scripts and 303 CI test suites. The harness detected missing pages, duplicates and slug collisions.',
    'Delivered a production library of 213 React and Astro components and 770 MDX pages for a Fortune 1000 manufacturer.']},
  {id:'studyfetch',name:'StudyFetch',role:'Senior Full-Stack Software Engineer · AI & EdTech',dates:'Aug — Nov 2025',stack:['LangChain','GPT-4','Next.js','React Native','PostgreSQL','MongoDB'],bullets:[
    'Owned the tutoring retrieval architecture, from document ingestion and chunking to embeddings and vector retrieval, supporting over a million student conversations.',
    'Built cross-platform study tools that turn PDFs, presentations and videos into learning materials.',
    'Tuned database schemas and Node.js APIs to keep API response times below 200 ms at peak load.']},
  {id:'luupli',name:'Luupli',role:'Founding Engineer · Senior Full-Stack and Mobile Developer',dates:'Apr 2021 — Mar 2024',stack:['React Native','Redux Toolkit','TypeScript','NestJS','WebSockets'],bullets:[
    'Owned mobile architecture from the first build to 10,000+ active users, with 45% engagement growth in six months.',
    'Shipped video streaming, real-time feeds and push notifications backed by NestJS microservices.',
    'Mentored three junior engineers and established PR reviews and design feedback practices.']},
  {id:'microverse',name:'Microverse',role:'Software Developer Intern',dates:'Jan — Jun 2022',stack:['React','D3.js','Node.js','Python','Azure'],bullets:[
    'Built a live analytics dashboard for instructors managing over 500 students.',
    'Integrated Azure services with the Node.js backend and used Python scripts to improve server-side processing.']},
  {id:'amalitech',name:'AmaliTech',role:'Software Engineer Intern',dates:'Mar — Sep 2021',stack:['Django','Python','PostgreSQL','React'],bullets:[
    'Built backend APIs for a community learning platform and integrated PostgreSQL for course materials and user records.',
    'Developed responsive course dashboards with React and Redux.']},
  {id:'teamalfy',name:'Teamalfy',role:'Senior Full-Stack Software Engineer',dates:'Apr 2017 — Nov 2020',stack:['AWS','Docker','GitHub Actions','Node.js','PostgreSQL'],bullets:[
    'Owned full-stack development for more than 12 clients across logistics, fintech and e-commerce.',
    'Built payment APIs using JWT and OAuth 2.0 for systems processing over 500 transactions per month.',
    'Established CI/CD pipelines with Docker, GitHub Actions and AWS. Deployment time fell by 50%, saving clients more than ten hours per release cycle.']}
];

export const toolkit = [
  ['Languages','TypeScript · Python · JavaScript · Go · SQL'],
  ['Interfaces','React · Next.js · Astro · React Native · Tailwind CSS'],
  ['Services','Node.js · NestJS · FastAPI · Fastify · WebSockets'],
  ['AI & retrieval','Claude API · Gemini · OpenAI · LangChain · LangGraph · RAG'],
  ['Data','PostgreSQL · pgvector · MongoDB · Redis · Prisma'],
  ['Infrastructure','Cloudflare · AWS · Docker · Kubernetes · Terraform · GitHub Actions · Linux · Caddy'],
  ['Content systems','Sveltia CMS · WordPress · HubSpot · Astro']
];

// One concrete example per station in the notebook.
export const circuits = [
  {id:'release',label:'Release infrastructure',name:'A shorter path to production',company:'Teamalfy',summary:'A repeatable release pipeline for client web and mobile systems.',steps:[
    ['Package','Docker packaged services into repeatable deployment units.'],
    ['Test','GitHub Actions ran automated checks in the delivery pipeline.'],
    ['Deploy','The AWS delivery pipeline cut deployment time by 50% and sustained 99.9% uptime.']]},
  {id:'dispatch',label:'Agentic workflows',name:'Follow a maintenance report',company:'OPSLY',summary:'A voice request becomes an authorized, traceable dispatch event.',steps:[
    ['Listen','A tenant reports an issue by voice using Gemini Live in the hackathon prototype.'],
    ['Authorize','Agent actions pass through authenticated NestJS endpoints with role-based access and an audit trail.'],
    ['Dispatch','Google Cloud Pub/Sub carries dispatch events. Socket.IO sends the resulting updates to the manager.']]},
  {id:'tutor',label:'Retrieval systems',name:'Find the passage behind an answer',company:'StudyFetch',summary:'A student’s document becomes context for a tutoring conversation.',steps:[
    ['Ingest','PDFs, slides and videos are ingested and split into chunks suitable for retrieval.'],
    ['Retrieve','Embeddings and vector search locate relevant chunks for a student’s question.'],
    ['Answer','LangChain passes the retrieved context to GPT-4 to support an explanation grounded in the study material.']]}
];
