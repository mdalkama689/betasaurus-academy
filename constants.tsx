// FIX: Add React import for icon components.
import React from 'react';
import { Milestone, Task, QuizCard, Activity, CaseStudy, ToolLink, Student, Holiday } from './types';

// FIX: Define and export icon components used in Sidebar.tsx.
export const CurriculumIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
export const StudentsIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.122-1.28-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.122-1.28.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
export const AttendanceIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
export const CaseStudiesIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
export const ToolsIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
export const TasksIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>;
export const QuizIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
export const ActivitiesIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 00.517 3.86l2.387.477a2 2 0 001.806.547a2 2 0 00.547-1.806l-.477-2.387a6 6 0 00-.517-3.86l-.158-.318a6 6 0 01-.517-3.86l-2.387-.477a2 2 0 01-.547-1.806zM15 9.118l1.414-1.414a2 2 0 10-2.828-2.828L12 6.294 10.586 4.879a2 2 0 10-2.828 2.828L9.172 9.118 7.757 10.532a2 2 0 102.828 2.828L12 11.944l1.414 1.414a2 2 0 102.828-2.828L15 9.118z" /></svg>;
export const SettingsIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;


export const DAILY_TASKS_DATA: Task[] = [
  { id: 1, text: 'Define your target audience for a chosen product.', completed: true },
  { id: 2, text: 'Perform keyword research for a blog post about "sustainable fashion".', completed: true },
  { id: 3, text: 'Write a compelling meta description for a webpage.', completed: false },
  { id: 4, text: 'Outline a content calendar for one week of social media posts.', completed: false },
  { id: 5, text: 'Analyze a competitor\'s website and identify 3 strengths.', completed: true },
  { id: 6, text: 'Set up a basic Google Analytics goal for form submissions.', completed: false },
  { id: 7, text: 'Create a simple A/B test hypothesis for a landing page headline.', completed: false },
  { id: 8, text: 'Draft a Facebook ad copy for a new local coffee shop.', completed: false },
  { id: 9, text: 'Identify three relevant influencers for a fitness brand.', completed: false },
  { id: 10, text: 'Write a 3-part email welcome sequence for a newsletter.', completed: false },
  { id: 11, text: 'Use an AI tool to generate 5 blog post ideas.', completed: false },
  { id: 12, text: 'Create a buyer persona for a B2B software company.', completed: false },
  { id: 13, text: 'Perform a basic SEO audit of your favorite website using a free tool.', completed: false },
  { id: 14, text: 'Write a short blog post (300 words) on a digital marketing topic.', completed: false },
  { id: 15, text: 'Design a simple infographic using Canva.', completed: false },
];

export const QUIZ_DATA: QuizCard[] = [
  { id: 1, question: 'What does SEO stand for?', answer: 'Search Engine Optimization.' },
  { id: 2, question: 'What is a "lead magnet"?', answer: 'An incentive offered to potential customers in exchange for their contact information.' },
  { id: 3, question: 'What does CTR stand for in digital advertising?', answer: 'Click-Through Rate.' },
  { id: 4, question: 'Name two popular social media platforms for B2B marketing.', answer: 'LinkedIn and Twitter.' },
  { id: 5, question: 'What is the purpose of A/B testing?', answer: 'To compare two versions of a webpage or app against each other to determine which one performs better.' },
  { id: 6, question: 'What is a "buyer persona"?', answer: 'A semi-fictional representation of your ideal customer based on market research and real data.' },
  { id: 7, question: 'What is "content marketing"?', answer: 'A marketing strategy focused on creating and distributing valuable, relevant, and consistent content to attract and retain a clearly defined audience.' },
  { id: 8, question: 'What is a "backlink" in SEO?', answer: 'A link from one website to another. Search engines like Google use backlinks as a signal of authority.' },
  { id: 9, question: 'What does PPC stand for?', answer: 'Pay-Per-Click, a model of internet marketing in which advertisers pay a fee each time one of their ads is clicked.' },
  { id: 10, question: 'What is a key benefit of email marketing?', answer: 'It provides a direct line of communication with your audience, high ROI, and you own the list.' },
];

export const ACTIVITIES_DATA: Activity[] = [
  { id: 1, title: 'Build a Landing Page', description: 'Create a simple landing page for a fictional product using a tool like Carrd or Mailchimp.' },
  { id: 2, title: 'Run a Mock Ad Campaign', description: 'Design the visuals and write the copy for a complete social media ad campaign for a brand you admire.' },
  { id: 3, title: 'Develop a Content Strategy', description: 'Choose a niche and create a 1-month content strategy, including blog topics, social posts, and an email newsletter.' },
  { id: 4, title: 'Perform a Competitor Analysis', description: 'Select a business and conduct a deep-dive analysis of two of its main competitors, focusing on their marketing strategies.' },
];

export const CASE_STUDIES_DATA: CaseStudy[] = [
    {
        id: 1,
        category: "Data-Driven Personalization",
        company: "Netflix",
        challenge: "How to keep subscribers engaged and reduce churn in a crowded streaming market.",
        solution: "Netflix invested heavily in a proprietary algorithm that analyzes user viewing data to offer hyper-personalized recommendations. Everything from the homepage rows to the artwork for a title is customized for each user.",
        results: "The recommendation engine is estimated to be worth over $1 billion per year, as it's responsible for over 80% of content watched on the platform, significantly increasing user retention.",
        keyTakeaway: "Using data to create a deeply personalized user experience is a powerful tool for customer retention.",
        moduleId: [2, 14]
    },
    {
        id: 2,
        category: "Community & User-Generated Content",
        company: "GoPro",
        challenge: "How to market a camera in a world where everyone has a smartphone.",
        solution: "GoPro focused on the experiences the camera enabled. They encouraged users to submit their most exciting footage, creating the 'GoPro Awards'. They then used this high-quality, authentic content across their social media and advertising.",
        results: "This strategy created a massive, engaged community and a continuous stream of free, powerful marketing content. Their YouTube channel became a media powerhouse.",
        keyTakeaway: "Empowering your customers to become your marketers can build an authentic brand and a loyal community.",
        moduleId: [6, 10]
    },
    {
        id: 3,
        category: "Emotional & Mission-Driven Marketing",
        company: "Dove",
        challenge: "To differentiate their soap in a saturated market and connect with women on a deeper level.",
        solution: "Launched the 'Campaign for Real Beauty' in 2004, which challenged traditional beauty standards. They used real women instead of models in their ads and created viral videos like 'Real Beauty Sketches'.",
        results: "Sales jumped from $2.5 billion to over $4 billion in the campaign's first decade. Dove became a global conversation leader about beauty and self-esteem.",
        keyTakeaway: "Connecting your brand to a powerful social mission can create deep emotional bonds with consumers.",
        moduleId: [15]
    },
    {
        id: 4,
        category: "Early-Stage Growth Hacking",
        company: "Dropbox",
        challenge: "High cost of paid advertising for a product people didn't know they needed.",
        solution: "Instead of ads, Dropbox implemented a simple two-sided referral program: 'Get 500MB of free space for every friend you refer'. This was built directly into the onboarding process.",
        results: "The referral program led to a 60% increase in signups permanently. It was a key driver in their growth from 100,000 to 4,000,000 users in just 15 months.",
        keyTakeaway: "Building growth mechanics directly into your product can be more effective and cheaper than traditional advertising.",
        moduleId: [4, 19]
    },
    {
        id: 5,
        category: "Viral Marketing",
        company: "Blendtec",
        challenge: "How to make a boring product (a blender) interesting and demonstrate its power.",
        solution: "Created the 'Will It Blend?' YouTube series where the founder, Tom Dickson, would attempt to blend various unusual items, from iPhones to golf balls, in their blender.",
        results: "The videos became a viral sensation, gaining hundreds of millions of views. Company sales increased by over 700% in a few years, driven almost entirely by the low-cost video series.",
        keyTakeaway: "Creative, entertaining content that demonstrates your product's core value can be an incredibly effective marketing tool.",
        moduleId: [5, 20]
    },
    {
        id: 6,
        category: "Disruptive Viral Video",
        company: "Dollar Shave Club",
        challenge: "How to compete with industry giants like Gillette in the men's razor market.",
        solution: "Launched with a hilarious, low-budget YouTube video starring the founder. The video was irreverent, directly called out the competitor's pain points (like high cost), and clearly explained their value proposition (quality razors for a few bucks a month).",
        results: "The video went viral, getting 12,000 orders in the first 48 hours. The brand was built on this personality and was eventually acquired by Unilever for a reported $1 billion.",
        keyTakeaway: "A strong brand voice and a clear, simple value proposition can disrupt even the most established industries.",
        moduleId: [11]
    },
    {
        id: 7,
        category: "Content & Experiential Marketing",
        company: "Red Bull",
        challenge: "To build a brand image associated with extreme energy and peak performance, not just a sugary drink.",
        solution: "Red Bull became a media company. They sponsored extreme sports athletes and hosted jaw-dropping events like the 'Stratos' space jump. They created high-quality content (magazines, films, shows) about these events, focusing on the story, not the product.",
        results: "Red Bull is now synonymous with extreme sports and adventure. They dominate the energy drink market by selling an identity and lifestyle, not just a beverage.",
        keyTakeaway: "Don't just sell a product; sell a lifestyle. Creating content and experiences around that lifestyle can build an incredibly strong brand.",
        moduleId: [8, 17]
    },
    {
        id: 8,
        category: "Social Media Engagement",
        company: "Wendy's",
        challenge: "To make a fast-food brand relevant and engaging to a younger audience on social media.",
        solution: "They adopted a unique, sassy, and humorous brand voice on Twitter. They engaged in witty banter with users and other brands, roasted competitors, and responded to customer comments in real-time.",
        results: "Wendy's Twitter account became famous, gaining millions of followers and huge amounts of free media coverage. This social media personality revitalized the brand's image.",
        keyTakeaway: "A distinctive and authentic brand voice on social media can be a powerful way to connect with audiences and stand out from the crowd.",
        moduleId: [9, 12]
    },
    {
        id: 9,
        category: "Personalization & UGC",
        company: "Spotify",
        challenge: "To retain users and create a 'sticky' platform in the face of intense competition from Apple Music and others.",
        solution: "They leveraged their vast user data to create highly personalized playlists like 'Discover Weekly'. They then took it a step further with their annual 'Wrapped' campaign, which provides users with shareable stats about their listening habits. ",
        results: "'Spotify Wrapped' is a viral marketing phenomenon every year, generating massive amounts of user-generated content and social proof, while reinforcing the value of the platform to each user.",
        keyTakeaway: "Using data to provide personal value and creating shareable moments can turn your users into your most effective marketing channel.",
        moduleId: [7, 13]
    },
    {
        id: 10,
        category: "Iconic Brand Building",
        company: "Nike",
        challenge: "To move beyond being just a shoe company and become a global symbol of determination and athletic achievement.",
        solution: "They created the 'Just Do It' slogan and partnered with iconic athletes like Michael Jordan. Their advertising focuses on inspirational stories of overcoming adversity, often with minimal focus on the product itself. They tell stories, not sell shoes.",
        results: "Nike is one of the most recognized and valuable brands in the world. 'Just Do It' is more than a tagline; it's a mindset that has transcended sport and culture.",
        keyTakeaway: "Focus on the 'why' behind your brand, not just the 'what'. A powerful, emotionally resonant message can build a legacy brand.",
        moduleId: [1]
    },
    {
        id: 11,
        category: "Moment & Social Media Marketing",
        company: "Oreo",
        challenge: "Staying relevant in real-time conversations.",
        solution: "During the 2013 Super Bowl, a power outage hit the stadium. Within minutes, Oreo's team designed and tweeted an ad with the caption 'You can still dunk in the dark'.",
        results: "The tweet was a massive viral hit, retweeted thousands of times, and generated more buzz than many of the multi-million dollar TV commercials. It became the textbook example of real-time marketing.",
        keyTakeaway: "Being agile and prepared to capitalize on cultural moments can lead to huge marketing wins with minimal budget."
    },
    {
        id: 12,
        category: "Buzz & Curiosity Marketing",
        company: "Airbnb",
        challenge: "How to convince people to trust strangers and stay in their homes instead of hotels.",
        solution: "Initially, they targeted major events where hotels were sold out, providing a clear solution to a real problem. They also focused on professional photography to make listings look more appealing and trustworthy, dramatically increasing bookings.",
        results: "This focus on trust and solving a specific need helped them overcome the initial social barrier, paving the way for their global expansion. Today, Airbnb is a travel industry giant.",
        keyTakeaway: "Building trust is paramount when introducing a new behavior. Focus on solving a pressing need and presenting your solution in the most trustworthy way possible.",
        moduleId: [3]
    },
    {
        id: 13,
        category: "Mass Adoption & Brand Building",
        company: "Uber",
        challenge: "Breaking into the heavily regulated and established taxi industry.",
        solution: "Uber launched city by city, often offering initial free rides and referral credits to build a user base quickly. They focused on a seamless app experience that solved major taxi pain points: easy payment, knowing your driver, and tracking your ride.",
        results: "This model of aggressive expansion, subsidized rides, and a superior user experience allowed them to achieve massive scale and become a verb in the English language.",
        keyTakeaway: "A frictionless user experience that solves a common frustration can be a powerful wedge to disrupt an entire industry.",
        moduleId: [16]
    },
    {
        id: 14,
        category: "Brand Turnaround & Content Marketing",
        company: "LEGO",
        challenge: "Near bankruptcy in the early 2000s due to over-diversification and losing touch with their core audience.",
        solution: "LEGO refocused on its core product: the brick. They also embraced their community, launching platforms like LEGO Ideas for user-submitted designs. Crucially, they expanded into content with 'The LEGO Movie', a film that was essentially a brilliant piece of brand advertising.",
        results: "The turnaround was a massive success. 'The LEGO Movie' was a box office hit that drove toy sales sky-high. LEGO is now one of the most powerful brands in the world.",
        keyTakeaway: "Sometimes, the best strategy is to return to your core product and celebrate what your most passionate customers love about you.",
        moduleId: [18]
    },
    {
        id: 15,
        category: "Guerilla & Competitor-Based Marketing",
        company: "BMW",
        challenge: "Competing in the highly competitive luxury car market, primarily against Audi.",
        solution: "BMW launched a famous guerilla marketing campaign with a billboard challenging Audi: 'Chess? No thanks, I'd rather be driving.' This sparked a 'billboard war' between the two brands, with each company responding with cleverer and larger ads.",
        results: "The campaign generated enormous free press and public attention, far more than a standard ad campaign would have. It positioned BMW as a confident and playful brand.",
        keyTakeaway: "Engaging with competitors directly (in a clever, not just negative way) can be a high-risk, high-reward strategy to generate significant buzz."
    }
];

export const TOOLS_LINKS_DATA: ToolLink[] = [
    { id: 1, category: 'SEO & Keyword Research', name: 'Google Keyword Planner', description: 'Discover new keywords and get search volume data from Google.', url: 'https://ads.google.com/home/tools/keyword-planner/' },
    { id: 2, category: 'SEO & Keyword Research', name: 'Ahrefs Webmaster Tools', description: 'A free tool to monitor your site\'s SEO health, check backlinks, and see keywords.', url: 'https://ahrefs.com/webmaster-tools' },
    { id: 3, category: 'SEO & Keyword Research', name: 'AnswerThePublic', description: 'Visualize search questions and suggested autocomplete searches.', url: 'https://answerthepublic.com/' },
    { id: 4, category: 'Analytics & Data', name: 'Google Analytics', description: 'The industry standard for tracking website traffic and user behavior.', url: 'https://analytics.google.com/' },
    { id: 5, category: 'Analytics & Data', name: 'Hotjar', description: 'Provides heatmaps, session recordings, and surveys to understand user behavior.', url: 'https://www.hotjar.com/' },
    { id: 6, category: 'Social Media Management', name: 'Buffer', description: 'Plan, schedule, and analyze your social media posts across platforms.', url: 'https://buffer.com/' },
    { id: 7, category: 'Social Media Management', name: 'Meta Business Suite', description: 'Manage your Facebook and Instagram presence from one place.', url: 'https://business.facebook.com/' },
    { id: 8, category: 'Design & Content Creation', name: 'Canva', description: 'An easy-to-use graphic design tool for creating social media graphics, presentations, and more.', url: 'https://www.canva.com/' },
    { id: 9, category: 'Design & Content Creation', name: 'Pexels', description: 'A great source for high-quality, free stock photos and videos.', url: 'https://www.pexels.com/' },
    { id: 10, category: 'Email Marketing', name: 'Mailchimp', description: 'A popular platform for email marketing, automation, and building landing pages.', url: 'https://mailchimp.com/' },
    { id: 11, category: 'Email Marketing', name: 'MailerLite', description: 'An affordable and user-friendly email marketing tool with great features.', url: 'https://www.mailerlite.com/' },
    { id: 12, category: 'AI & Writing Assistants', name: 'Grammarly', description: 'An AI-powered writing assistant that helps with grammar, spelling, and tone.', url: 'https://www.grammarly.com/' },
    { id: 13, category: 'AI & Writing Assistants', name: 'Hemingway App', description: 'Makes your writing bold and clear by highlighting complex sentences and common errors.', url: 'https://hemingwayapp.com/' },
];

export const STUDENTS_DATA: Student[] = [
    { 
      id: 1, 
      studentId: 'BA/DM/2025-26/001', 
      name: 'Aarav Sharma', 
      email: 'aarav.sharma@example.com', 
      mobile: '+91 98765 43210', 
      address: '123, MG Road, Bangalore, Karnataka, 560001', 
      avatar: 'https://i.pravatar.cc/150?u=aarav', 
      enrollmentDate: '2024-01-15', 
      progress: 85,
      tasksCompleted: 18,
      totalTasks: 20,
      programName: 'Digital Marketing with AI',
      termStartDate: '2024-01-01',
      termEndDate: '2024-08-31',
      issueDate: '2024-09-10',
      certificateComment: 'Aarav has shown exceptional skills in SEO and content strategy. A true asset to any team.',
    },
    { 
      id: 2, 
      studentId: 'BA/DM/2025-26/002', 
      name: 'Priya Patel', 
      email: 'priya.patel@example.com', 
      mobile: '+91 91234 56789', 
      address: '45, Juhu Beach, Mumbai, Maharashtra, 400049', 
      avatar: 'https://i.pravatar.cc/150?u=priya', 
      enrollmentDate: '2024-01-18', 
      progress: 92,
      tasksCompleted: 19,
      totalTasks: 20,
      programName: 'Digital Marketing with AI',
      termStartDate: '2024-01-01',
      termEndDate: '2024-08-31',
      issueDate: '2024-09-10',
      certificateComment: 'Priya excels in social media marketing and community engagement. Highly creative and dedicated.',
    },
    { 
      id: 3, 
      studentId: 'BA/DM/2025-26/003', 
      name: 'Rohan Gupta', 
      email: 'rohan.gupta@example.com', 
      mobile: '+91 99887 76655', 
      address: '789, Connaught Place, New Delhi, Delhi, 110001', 
      avatar: 'https://i.pravatar.cc/150?u=rohan', 
      enrollmentDate: '2024-02-01', 
      progress: 78,
      tasksCompleted: 15,
      totalTasks: 20,
      programName: 'Digital Marketing with AI',
      termStartDate: '2024-01-01',
      termEndDate: '2024-08-31',
      issueDate: '2024-09-10',
      certificateComment: 'Rohan has a strong analytical mind, perfect for PPC and data analysis. Consistently delivered great results.',
    },
    { 
      id: 4, 
      studentId: 'BA/DM/2025-26/004', 
      name: 'Ananya Reddy', 
      email: 'ananya.reddy@example.com', 
      mobile: '+91 91122 33445', 
      address: '10, Banjara Hills, Hyderabad, Telangana, 500034', 
      avatar: 'https://i.pravatar.cc/150?u=ananya', 
      enrollmentDate: '2024-02-05', 
      progress: 65,
      tasksCompleted: 13,
      totalTasks: 20,
      programName: 'Digital Marketing with AI',
      termStartDate: '2024-01-01',
      termEndDate: '2024-08-31',
      issueDate: '2024-09-10',
      certificateComment: 'Ananya shows great promise in email marketing and automation. Eager to learn and apply new skills.',
    },
];

export const HOLIDAYS_DATA: Holiday[] = [
    { date: '2024-01-26', name: 'Republic Day' },
    { date: '2024-03-25', name: 'Holi' },
    { date: '2024-08-15', name: 'Independence Day' },
    { date: '2024-10-02', name: 'Gandhi Jayanti' },
    { date: '2024-10-31', name: 'Diwali' },
    { date: '2024-12-25', name: 'Christmas Day' },
];

export const COURSE_DATA: Milestone[] = [
  {
    id: 1,
    title: 'Milestone 1',
    duration: '3 weeks',
    longTitle: 'Digital Marketing, Website Planning & Creation',
    description: 'This milestone covers essential digital marketing strategies, audience research, and campaign execution alongside mastering website creation with WordPress. Learners will develop market insights, craft value-driven strategies, and build optimized, professional websites that align with marketing objectives.',
    stats: {
      liveSessions: 9,
      caseStudies: 2,
      cheatSheets: 3,
      quizzes: 3,
    },
    modules: [
      {
        id: 1,
        title: 'Fundamentals of Digital Marketing',
        topics: [
          { title: 'Marketing Objectives', description: 'Defining clear, measurable goals for marketing campaigns.', content: 'Content for Marketing Objectives goes here.' },
          { title: 'Business and Competitive Analysis', description: 'Analyzing the market landscape and competitor strategies.', content: 'Content for Business and Competitive Analysis goes here.' },
          { title: 'Customer Engagement', description: 'Strategies to build and maintain relationships with customers.', content: 'Content for Customer Engagement goes here.' },
          { title: 'Brand Development', description: 'Creating and managing a strong brand identity.', content: 'Content for Brand Development goes here.' },
          { title: 'Campaign Execution', description: 'The process of launching and managing marketing campaigns.', content: 'Content for Campaign Execution goes here.' },
          { title: 'Market Analysis', description: 'Understanding market trends, size, and opportunities.', content: 'Content for Market Analysis goes here.' },
        ],
        caseStudy: [{name: 'Swiggy', logoUrl: ''}],
        quiz: [ { id: 1, question: 'What is a primary marketing objective?', answer: 'A clear, measurable goal for a campaign, such as increasing sales by 10%.' }, ],
        dailyTask: { id: 1, text: 'Analyze the brand identity of a major company like Apple or Nike.', completed: false },
        dailyActivity: {
          id: 1,
          title: 'Competitor Snapshot',
          description: 'Choose a local business and identify one key competitor. List one strength and one weakness for the competitor.',
        },
      },
      {
        id: 2,
        title: 'Market Research',
        topics: [
          { title: 'Market Understanding', description: 'Gaining deep insights into the target market.', content: 'Content for Market Understanding goes here.' },
          { title: 'Buyer Persona Development', description: 'Creating detailed profiles of ideal customers.', content: 'Content for Buyer Persona Development goes here.' },
          { title: 'Value Proposition Design', description: 'Articulating the unique value your product offers.', content: 'Content for Value Proposition Design goes here.' },
          { title: 'Research Techniques', description: 'Methods for gathering qualitative and quantitative data.', content: 'Content for Research Techniques goes here.' },
          { title: 'Survey Development', description: 'Designing effective surveys to gather customer insights.', content: 'Content for Survey Development goes here.' },
          { title: 'Digital Marketing Strategies', description: 'Developing strategies based on research and market understanding.', content: 'Content for Digital Marketing Strategies goes here.' },
        ],
        caseStudy: [{name: 'Netflix', logoUrl: ''}],
        quiz: [ { id: 2, question: 'What is a buyer persona?', answer: 'A semi-fictional representation of your ideal customer based on research.' }, ],
        dailyTask: { id: 2, text: 'Create a simple buyer persona for a new coffee shop.', completed: false },
        dailyActivity: {
          id: 2,
          title: 'Value Proposition Canvas',
          description: 'For a product you use daily, sketch out its basic value proposition. What customer "jobs" does it solve?',
        },
      },
      {
        id: 3,
        title: 'Website Creation',
        topics: [
          { title: 'WordPress Basics', description: 'Understanding the fundamentals of the WordPress platform.', content: 'Content for WordPress Basics goes here.' },
          { title: 'Website Fundamentals', description: 'Core principles of effective website design and structure.', content: 'Content for Website Fundamentals goes here.' },
          { title: 'WordPress Configuration', description: 'Setting up and configuring a WordPress installation.', content: 'Content for WordPress Configuration goes here.' },
          { title: 'Theme and Design Customization', description: 'Customizing the look and feel of a WordPress site.', content: 'Content for Theme and Design Customization goes here.' },
          { title: 'Content Management', description: 'Creating, editing, and managing content in WordPress.', content: 'Content for Content Management goes here.' },
          { title: 'Advanced Features and Tools', description: 'Using plugins and advanced tools to extend functionality.', content: 'Content for Advanced Features and Tools goes here.' },
        ],
        caseStudy: [],
        quiz: [ { id: 3, question: 'What is a WordPress theme?', answer: 'A theme controls the design and presentation of the website content.' }, ],
        dailyTask: { id: 3, text: 'Find and list 3 popular WordPress page builder plugins.', completed: false },
        dailyActivity: {
          id: 3,
          title: 'Theme Exploration',
          description: 'Browse a WordPress theme marketplace like ThemeForest and find a theme that you like. What features make it appealing?',
        },
      },
    ],
  },
  {
    id: 2,
    title: 'Milestone 2',
    duration: '5 weeks',
    longTitle: 'Search Engine Optimisation & Content Marketing',
    description: 'This milestone dives into the fundamentals of SEO, from understanding search engines and SERPs to advanced on-page, technical, and local SEO strategies. Learners will explore keyword research, content optimization, and schema markup while mastering tools and techniques to enhance site performance and visibility. It also emphasizes local SEO tactics to help businesses dominate neighborhood searches effectively.',
    stats: {
      liveSessions: 15,
      caseStudies: 4,
      cheatSheets: 5,
      quizzes: 5,
    },
    modules: [
      {
        id: 4,
        title: 'Introduction to SEO',
        topics: [
          { title: 'Introduction to SEO and Its Importance', description: 'The value of organic search.', content: 'Content goes here.'},
          { title: 'Understanding Search Engines, SERPs, and Zero-Click Searches', description: 'How search works today.', content: 'Content goes here.'},
          { title: 'AEO, SGE & AIO: The AI Era of SEO', description: 'The impact of AI on search.', content: 'Content goes here.'},
          { title: 'Keyword Research Basics', description: 'Finding the right terms to target.', content: 'Content goes here.'},
          { title: 'AI-Driven & Entity-Based Keyword Targeting', description: 'Advanced keyword strategies.', content: 'Content goes here.'},
          { title: 'Advanced Keyword Strategies', description: 'Beyond the basics.', content: 'Content goes here.'},
          { title: 'Search Experience Optimization (SXO) & Voice Search Readiness', description: 'Optimizing for users and voice.', content: 'Content goes here.'},
          { title: 'Keyword Competition and Volume Analysis', description: 'Analyzing keyword metrics.', content: 'Content goes here.'},
        ],
        caseStudy: [{name: 'Myntra', logoUrl: ''}, {name: 'Keyword Research 1', logoUrl: ''}],
        quiz: [{id: 41, question: "What is AEO?", answer: "Answer Engine Optimization."}],
        dailyTask: {id: 4, text: 'Perform basic keyword research for a local business.', completed: false},
        dailyActivity: {id: 4, title: 'SERP Analysis', description: 'Analyze the SERP for a competitive keyword.'},
      },
      {
        id: 5,
        title: 'On Page SEO',
        topics: [
          { title: 'On-Page SEO Fundamentals', description: 'Core principles of on-page optimization.', content: 'Content goes here.'},
          { title: 'Meta Tags & AI-Powered Optimization', description: 'Crafting effective titles and descriptions.', content: 'Content goes here.'},
          { title: 'Headings, Image SEO & Alt Tags', description: 'Structuring content for users and bots.', content: 'Content goes here.'},
          { title: 'Website & URL Structure for SEO', description: 'Creating a logical site architecture.', content: 'Content goes here.'},
          { title: 'Content Optimization & SEO Mistakes to Avoid', description: 'Best practices for content.', content: 'Content goes here.'},
          { title: 'Internal Linking & Anchor Text Strategy', description: 'Connecting your content.', content: 'Content goes here.'},
          { title: 'SEO Authority Signals & Open Graph Tags', description: 'Building trust and social signals.', content: 'Content goes here.'},
          { title: 'Technical SEO Essentials', description: 'A preview of technical topics.', content: 'Content goes here.'},
        ],
        caseStudy: [],
        quiz: [{id: 51, question: "What is a meta tag?", answer: "A snippet of text that describes a page's content."}],
        dailyTask: {id: 5, text: 'Optimize a blog post title and meta description.', completed: false},
        dailyActivity: {id: 5, title: 'Image SEO', description: 'Find an image on a website and write an optimized alt tag for it.'},
      },
      {
        id: 6,
        title: 'Technical SEO',
        topics: [
          { title: 'Broken Link Fixing & Redirection Setup', description: 'Managing links and redirects.', content: 'Content goes here.'},
          { title: 'Site Speed Optimization with Tools & AI', description: 'Making your website faster.', content: 'Content goes here.'},
          { title: 'Mobile-Friendly & Responsive Design (SXO Focus)', description: 'Optimizing for mobile devices.', content: 'Content goes here.'},
          { title: 'Essential Chrome Extensions for SEO', description: 'Tools for technical analysis.', content: 'Content goes here.'},
          { title: 'Schema Markup Basics & Its Role in AEO', description: 'Adding structured data to your site.', content: 'Content goes here.'},
          { title: 'Types of Schema & Implementation Methods', description: 'Different schema types and how to add them.', content: 'Content goes here.'},
          { title: 'Breadcrumbs & Schema Validation Techniques', description: 'Navigation and validation.', content: 'Content goes here.'},
          { title: 'Google Search Console: Setup and Usage', description: 'The essential tool for SEOs.', content: 'Content goes here.'},
        ],
        caseStudy: [{name: 'Myntra', logoUrl: ''}, {name: 'Keyword Research 2', logoUrl: ''}],
        quiz: [{id: 61, question: "What is schema markup?", answer: "Code that helps search engines understand your content."}],
        dailyTask: {id: 6, text: 'Use Google PageSpeed Insights to test a website.', completed: false},
        dailyActivity: {id: 6, title: 'Robots.txt Analysis', description: 'Find and analyze the robots.txt file of a major website.'},
      },
      {
        id: 7,
        title: 'Web Analytics & Monitoring',
        topics: [
            { title: 'Overview of Google Analytics', description: 'Understanding web analytics.', content: 'Content goes here.' },
            { title: 'Setting Up Google Analytics', description: 'Installation and configuration.', content: 'Content goes here.' },
            { title: 'Advanced Reporting in Google Analytics', description: 'Deep diving into data.', content: 'Content goes here.' },
            { title: 'Introduction to Google Analytics 4', description: 'The new GA standard.', content: 'Content goes here.' },
            { title: 'SEO Performance Reporting', description: 'Tracking your SEO success.', content: 'Content goes here.' },
            { title: 'Off-Page SEO Basics', description: 'Building authority.', content: 'Content goes here.' },
            { title: 'Understanding Backlinks', description: 'The cornerstone of off-page SEO.', content: 'Content goes here.' },
            { title: 'Backlink Types and Their Impact', description: 'Different kinds of links.', content: 'Content goes here.' },
            { title: 'Backlink Acquisition Strategies', description: 'How to earn backlinks.', content: 'Content goes here.' },
            { title: 'Content Submission Techniques', description: 'Getting your content out there.', content: 'Content goes here.' },
            { title: 'Link Building Best Practices', description: 'Doing it the right way.', content: 'Content goes here.' },
        ],
        caseStudy: [{name: 'Lenskart', logoUrl: ''}],
        quiz: [{id: 71, question: "What is a backlink?", answer: "A link from one website to another."}],
        dailyTask: {id: 7, text: 'Set up a custom report in Google Analytics.', completed: false},
        dailyActivity: {id: 7, title: 'Backlink Check', description: 'Use a free tool to check the backlinks of a website.'},
      },
      {
        id: 8,
        title: 'Content Marketing',
        topics: [
            { title: 'Website SEO Audit: Importance and Frequency', description: 'Checking your site\'s health.', content: 'Content goes here.' },
            { title: 'SEO Audit Checklists and Tools (GSC, Technical Audit)', description: 'How to perform an audit.', content: 'Content goes here.' },
            { title: 'Introduction to Content Marketing & Its Benefits', description: 'Why content is king.', content: 'Content goes here.' },
            { title: 'Content Types & Funnel Stages (TOFU, MOFU, BOFU)', description: 'Content for every stage.', content: 'Content goes here.' },
            { title: 'User Intent & Content Strategy (SXO Focus)', description: 'Creating content for users.', content: 'Content goes here.' },
            { title: 'Copywriting vs Content Writing: Key Differences', description: 'Understanding the nuances.', content: 'Content goes here.' },
            { title: 'Elements & Techniques of Effective Copywriting', description: 'Writing to persuade.', content: 'Content goes here.' },
            { title: 'AI-Driven Content Strategy & Optimization for AI Tools', description: 'Using AI for content.', content: 'Content goes here.' },
        ],
        caseStudy: [{name: 'MPNRC.org', logoUrl: ''}],
        quiz: [{id: 81, question: "What does TOFU stand for?", answer: "Top of the Funnel."}],
        dailyTask: {id: 8, text: 'Outline a content piece for each funnel stage.', completed: false},
        dailyActivity: {id: 8, title: 'Content Audit', description: 'Perform a mini content audit on a small website or blog.'},
      }
    ]
  },
  {
    id: 3,
    title: 'Milestone 3',
    duration: '3 weeks',
    longTitle: 'Social Media and Influencer Marketing',
    description: 'This milestone focuses on mastering social media platforms like Facebook, LinkedIn, YouTube, and Instagram while developing effective marketing strategies. It also covers influencer marketing, including campaign planning, connecting with influencers, and leveraging paid promotions to enhance brand reach and engagement.',
    stats: {
      liveSessions: 9,
      caseStudies: 3,
      cheatSheets: 3,
      quizzes: 3,
    },
    modules: [
        {
            id: 9,
            title: 'Social Media Marketing - I',
            topics: [
                { title: 'Social Media Marketing Basics', description: 'An introduction to the core concepts of social media marketing.', content: 'Content for Social Media Marketing Basics will be available soon.' },
                { title: 'SMM Strategies and Organic Marketing', description: 'Learn to develop effective strategies for organic growth on social media.', content: 'Content for SMM Strategies and Organic Marketing will be available soon.' },
                { title: 'Social Brand Management', description: 'Techniques for building and managing a consistent brand identity on social platforms.', content: 'Content for Social Brand Management will be available soon.' },
                { title: 'Audience Persona Development', description: 'How to create detailed audience personas to guide your marketing efforts.', content: 'Content for Audience Persona Development will be available soon.' },
                { title: 'Facebook Marketing Essentials', description: 'Mastering the fundamentals of marketing on the Facebook platform.', content: 'Content for Facebook Marketing Essentials will be available soon.' },
                { title: 'Utilizing Meta Business Suite', description: 'A guide to using Meta\'s tools for managing Facebook and Instagram presence.', content: 'Content for Utilizing Meta Business Suite will be available soon.' },
                { title: 'YouTube Marketing Strategies', description: 'Strategies for growing and engaging an audience on YouTube.', content: 'Content for YouTube Marketing Strategies will be available soon.' },
                { title: 'Instagram Marketing and Content Planning', description: 'Learn how to effectively market and plan content for Instagram.', content: 'Content for Instagram Marketing and Content Planning will be available soon.' },
            ],
            caseStudy: [
                { name: 'Zomato', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/75/Zomato_logo.png', height: '18px' },
                { name: 'Blinkit', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Blinkit_logo.svg/2560px-Blinkit_logo.svg.png', height: '22px' },
            ],
            quiz: [{id: 91, question: "Placeholder question for Module 9?", answer: "Placeholder answer."}],
            dailyTask: {id: 9, text: 'Create an audience persona for a new local coffee shop.', completed: false},
            dailyActivity: {id: 9, title: 'Analyze a Brand\'s Instagram', description: 'Choose a popular brand and analyze their Instagram feed. What is their content strategy?'},
        },
        {
            id: 10,
            title: 'Social Media Marketing - II',
            topics: [
                { title: 'Introduction to LinkedIn', description: 'Understanding the LinkedIn platform for professional networking and marketing.', content: 'Content for Introduction to LinkedIn will be available soon.' },
                { title: 'LinkedIn Strategy Development', description: 'How to develop a comprehensive marketing strategy for LinkedIn.', content: 'Content for LinkedIn Strategy Development will be available soon.' },
                { title: 'Content Creation for LinkedIn', description: 'Best practices for creating engaging and professional content on LinkedIn.', content: 'Content for Content Creation for LinkedIn will be available soon.' },
                { title: 'LinkedIn Page Optimization for Businesses', description: 'Techniques to optimize a LinkedIn Company Page for maximum visibility.', content: 'Content for LinkedIn Page Optimization for Businesses will be available soon.' },
                { title: 'Twitter Marketing Techniques', description: 'Leveraging Twitter for real-time marketing and brand engagement.', content: 'Content for Twitter Marketing Techniques will be available soon.' },
                { title: 'Marketing with Pinterest', description: 'Using Pinterest as a visual discovery engine to drive traffic and sales.', content: 'Content for Marketing with Pinterest will be available soon.' },
                { title: 'Social Media Marketing Strategy for Product Launch (B2B & B2C)', description: 'How to plan and execute a social media strategy for a new product.', content: 'Content for Social Media Marketing Strategy for Product Launch (B2B & B2C) will be available soon.' },
                { title: 'Key Metrics in Social Media Marketing', description: 'Understanding and tracking the most important social media metrics.', content: 'Content for Key Metrics in Social Media Marketing will be available soon.' },
                { title: 'Utilization of Social Media Management Tools', description: 'An overview of tools like Buffer, Hootsuite, etc., to streamline social media management.', content: 'Content for Utilization of Social Media Management Tools will be available soon.' },
                { title: 'Creation of Social Media Content Calendar and Progress Reports', description: 'Learn to plan content in advance and report on performance.', content: 'Content for Creation of Social Media Content Calendar and Progress Reports will be available soon.' },
            ],
            caseStudy: [],
            quiz: [{id: 101, question: "Placeholder question for Module 10?", answer: "Placeholder answer."}],
            dailyTask: {id: 10, text: 'Outline a week-long social media content calendar for a fictional brand.', completed: false},
            dailyActivity: {id: 10, title: 'Optimize a LinkedIn Profile', description: 'Review your personal LinkedIn profile and identify three areas for improvement based on best practices.'},
        },
        {
            id: 11,
            title: 'Influencer Marketing',
            topics: [
                { title: 'Introduction to Influencer Marketing', description: 'The fundamentals of influencer marketing and its role in the marketing mix.', content: 'Content for Introduction to Influencer Marketing will be available soon.' },
                { title: 'Benefits of Influencer Marketing for Brands', description: 'Exploring the advantages of collaborating with influencers.', content: 'Content for Benefits of Influencer Marketing for Brands will be available soon.' },
                { title: 'Successful Influencer Marketing Campaigns', description: 'Analyzing case studies of effective influencer campaigns.', content: 'Content for Successful Influencer Marketing Campaigns will be available soon.' },
                { title: 'Connecting with the Right Influencers', description: 'Strategies for identifying and reaching out to relevant influencers.', content: 'Content for Connecting with the Right Influencers will be available soon.' },
                { title: 'Influencer Marketing Platforms', description: 'An overview of platforms that help manage influencer campaigns.', content: 'Content for Influencer Marketing Platforms will be available soon.' },
                { title: 'Strategies for Paid Promotions, Gifts, and Giveaways', description: 'Different models for compensating and collaborating with influencers.', content: 'Content for Strategies for Paid Promotions, Gifts, and Giveaways will be available soon.' },
                { title: 'Brand Ambassadors and Affiliate Programs', description: 'Building long-term relationships with influencers.', content: 'Content for Brand Ambassadors and Affiliate Programs will be available soon.' },
                { title: 'Influencer Campaign Strategy and Setup', description: 'A step-by-step guide to planning and launching an influencer campaign.', content: 'Content for Influencer Campaign Strategy and Setup will be available soon.' },
            ],
            caseStudy: [{ 
                name: 'KUKU FM', 
                logoUrl: 'https://storage.googleapis.com/kukufm-user-assets/brand_collateral/KukuFM_Logo_Main_4x.png',
                height: '24px'
            }],
            quiz: [{id: 111, question: "Placeholder question for Module 11?", answer: "Placeholder answer."}],
            dailyTask: {id: 11, text: 'Identify three potential influencers for a brand in a niche you are interested in.', completed: false},
            dailyActivity: {id: 11, title: 'Draft an Influencer Outreach Email', description: 'Write a short, professional email to a fictional influencer proposing a collaboration.'},
        },
    ],
  },
  {
    id: 4,
    title: 'Milestone 4',
    duration: '7 weeks',
    longTitle: 'Performance Marketing',
    description: 'This milestone focuses on mastering paid marketing strategies across platforms for B2B, B2C, and D2C. Learners will explore Meta Ads, Facebook Pixel, e-commerce catalogs, and advanced tools for ad creation, targeting, and optimization. It also covers SEM, remarketing, and Google Ads, along with third-party advertising strategies like Disney+ Hotstar campaigns, ensuring a result-driven marketing approach.',
    stats: {
      liveSessions: 7,
      caseStudies: 7,
      cheatSheets: 7,
      quizzes: 7,
    },
    modules: [
      {
        id: 12,
        title: 'Introduction to Meta Ads',
        topics: [
          {
            title: 'Performance Marketing Basics',
            description: 'Understand the core concepts of performance-driven advertising.',
            content: `Performance marketing is a model where advertisers pay only when a specific action is completed, such as a sale, a lead, or a click. It's a data-driven approach focused on ROI (Return on Investment).

**Key Principles:**
- **Measurable Goals:** Every campaign has a clear, quantifiable objective (e.g., acquire 100 new customers).
- **Tracking & Attribution:** Using tools like pixels and UTM parameters to track user actions and attribute conversions to the correct channel.
- **Optimization:** Continuously analyzing data and making adjustments to campaigns to improve performance and lower costs.
- **Focus on ROI:** The ultimate measure of success is whether the campaign is profitable.`
          },
          {
            title: 'Platform Types for Marketing',
            description: 'Overview of different advertising platforms and their strengths.',
            content: `The digital landscape offers a variety of platforms, each with unique strengths:

- **Search Engines (Google, Bing):** Best for capturing high-intent users who are actively searching for a solution. You target keywords.
- **Social Media (Meta, TikTok, LinkedIn):** Best for building brand awareness and targeting users based on their demographics, interests, and behaviors.
- **Display Networks (Google Display Network):** Great for broad reach and remarketing using visual ads on a vast network of websites and apps.
- **Video Platforms (YouTube):** Ideal for storytelling, product demonstrations, and reaching a massive, engaged audience.`
          },
          {
            title: 'Competitor Analysis in Marketing',
            description: 'Learn how to analyze competitor strategies to find opportunities.',
            content: `Analyzing your competitors' advertising efforts can reveal valuable insights.

**What to Look For:**
- **Ad Copy & Creatives:** What messaging and visuals are they using? What pain points are they addressing?
- **Offers & Promotions:** Are they offering discounts, free trials, or other incentives?
- **Landing Pages:** Where are they sending their ad traffic? What is the user experience like?
- **Ad Platforms:** Where are they running ads?

**Tools for Analysis:**
- **Meta Ad Library:** A free tool that shows you all the active ads for any Facebook Page. This is an invaluable resource.
- **SEMrush / Ahrefs:** Paid tools that can show you a competitor's estimated ad spend, top keywords, and ad copy for Google Ads.`
          },
          {
            title: 'Platform Selection: B2B, B2C, D2C',
            description: 'Choose the right platform based on your business model.',
            content: `Your business model dictates the best platforms to use:

- **B2C (Business-to-Consumer):** Selling products/services directly to individuals.
  - **Best Platforms:** Meta (Facebook & Instagram), TikTok, Pinterest, Google Search & Shopping. These platforms excel at visual appeal and interest-based targeting.

- **B2B (Business-to-Business):** Selling to other companies.
  - **Best Platforms:** LinkedIn, Google Search. LinkedIn is unmatched for targeting based on job title, company size, and industry.

- **D2C (Direct-to-Consumer):** A brand that manufactures and sells its own product directly to consumers, bypassing traditional retailers.
  - **Strategy:** Often a mix of B2C platforms, but with a strong emphasis on brand building, community, and customer lifetime value.`
          },
          {
            title: 'Meta Ads Introduction',
            description: 'Understand the Meta Ads ecosystem (Facebook, Instagram, etc.).',
            content: `Meta is a dominant force in digital advertising, encompassing Facebook, Instagram, Messenger, and the Audience Network.

**Why Use Meta Ads?**
- **Massive Reach:** Over 3 billion monthly active users across its apps.
- **Powerful Targeting:** Unparalleled options to target users based on demographics, interests, and online behaviors.
- **Diverse Ad Formats:** From single images and videos to carousels, stories, and interactive Instant Experiences.
- **Full-Funnel Advertising:** You can run campaigns for every stage of the customer journey, from brand awareness to conversion.`
          },
          {
            title: 'Facebook Page Creation and Boosting',
            description: 'Set up a professional Facebook Page and understand post boosting.',
            content: `A Facebook Page is your business's home on the platform.

**Creating a Page:**
- Go to facebook.com/pages/create.
- Choose a category, name, and add essential information like a profile picture, cover photo, description, and contact details.

**Boosting a Post:**
- **What it is:** A simple form of advertising where you pay to show a specific post to a wider audience than it would reach organically.
- **When to use it:** Good for increasing the visibility of important announcements or popular content.
- **Limitations:** Boosting offers limited targeting and optimization options compared to creating a full campaign in Ads Manager. It's a good starting point but not a professional strategy.`
          },
          {
            title: 'Ads Manager & Ads Library Features',
            description: 'Navigate the key tools for advertisers.',
            content: `**Ads Manager:**
This is the central hub for creating, managing, and analyzing all your Meta ad campaigns.
- **Structure:** Account > Campaign > Ad Set > Ad.
- **Campaign:** The overall objective (e.g., get sales).
- **Ad Set:** Defines your targeting, budget, schedule, and ad placements.
- **Ad:** The creative itself (image/video and copy).

**Ads Library:**
A publicly accessible, searchable database of all ads currently running on Meta platforms.
- **Primary Use:** Competitor research. You can see the exact ads your competitors are running, which creatives they are using, and how long the ads have been active.`
          },
          {
            title: 'Campaign Structure and Objectives',
            description: 'Learn about the different campaign goals in Meta Ads.',
            content: `Choosing the right objective is the most important step in creating a campaign. Meta's AI optimizes your campaign based on this choice.

**Main Objectives:**
- **Awareness:** Show your ads to the maximum number of people (e.g., Reach, Brand Awareness).
- **Traffic:** Send people to a destination, like your website or app.
- **Engagement:** Get more post engagements, Page likes, or event responses.
- **Leads:** Collect information from people interested in your business.
- **App Promotion:** Get people to install or use your app.
- **Sales (Conversions):** Encourage people to take a specific action on your website, like making a purchase.`
          },
          {
            title: 'Budgeting, Scheduling, and Detailed Targeting with AI',
            description: 'Control your ad spend and reach the right audience.',
            content: `**Budgeting:**
- **Daily Budget:** The average amount you'll spend per day.
- **Lifetime Budget:** The maximum you'll spend over the entire campaign duration.

**Scheduling:**
- You can run ads continuously or set a start and end date.
- You can also schedule ads to run only on specific days or at certain times (ad scheduling).

**Detailed Targeting:**
This is where you define your audience. You can layer targeting options based on:
- **Demographics:** Age, gender, location, language.
- **Interests:** Pages liked, hobbies, related topics.
- **Behaviors:** Purchase history, device usage.

**Advantage+ Audience (AI):**
Meta's AI can automatically expand your targeting beyond your initial selections if it predicts it can find better results, helping you discover new customer segments.`
          }
        ],
        caseStudy: [{ name: 'Passport', logoUrl: 'https://em-content.zobj.net/source/apple/354/passport_1f6e2.png', height: '32px' }],
        quiz: [
          {id: 121, question: "What is the primary focus of performance marketing?", answer: "Achieving measurable results and a positive Return on Investment (ROI)."},
          {id: 122, question: "What is the Meta Ad Library primarily used for?", answer: "Researching competitors' active ad campaigns."}
        ],
        dailyTask: {id: 12, text: 'Use the Meta Ad Library to find 3 ads from a major brand and analyze their messaging.', completed: false},
        dailyActivity: {id: 12, title: 'Objective Selection', description: 'For a local restaurant, which Meta Ads campaign objective would you choose to get more table reservations on their website? Why?'},
      },
      {
        id: 13,
        title: 'Meta Ads Campaign Structure',
        topics: [
            {
                title: 'AI-Powered Ad Strategies & Optimization',
                description: 'Leverage Meta\'s AI to automate and enhance campaign performance.',
                content: `Meta's advertising platform is heavily reliant on AI and machine learning to deliver results. Understanding how to work *with* the AI is key to success.

**Key AI-Powered Features:**
- **Advantage+ Campaigns:** These are highly automated campaign types where you provide the creative assets and business goals, and Meta's AI handles the targeting, placements, and optimization.
- **Dynamic Creative:** You provide multiple ad components (images, videos, headlines, descriptions), and Meta's AI automatically combines them in different ways to find the best-performing combinations for different users.
- **Automated Bidding Strategies:** Instead of setting manual bids, you choose a goal like "Maximize conversions" or "Lowest cost per result," and the AI manages your bids in real-time.`
            },
            {
                title: 'Advanced Campaign Budget Optimization & A/B Testing',
                description: 'Manage your budget effectively and test for what works best.',
                content: `**Campaign Budget Optimization (CBO):**
- **What it is:** You set your budget at the campaign level, rather than for each individual ad set. Meta's AI then automatically distributes the budget in real-time to the best-performing ad sets.
- **Why use it:** It simplifies budget management and ensures your money is spent more efficiently, maximizing your total number of results.

**A/B Testing (Split Testing):**
- **What it is:** A scientific method to compare different versions of your ads to see which one performs better. You can test one variable at a time.
- **Variables to Test:**
    - **Creative:** Image A vs. Video B.
    - **Audience:** Interest Group A vs. Lookalike Audience B.
    - **Placement:** Automatic Placements vs. Manual (e.g., only Instagram Stories).
    - **Copy:** Headline A vs. Headline B.
- **Process:** Meta will split your audience and budget evenly to ensure a fair test and declare a statistically significant winner.`
            },
            {
                title: 'Facebook Engagement & Conversion Ads Setup',
                description: 'Learn to set up campaigns for building community and driving sales.',
                content: `**Engagement Campaigns:**
- **Goal:** To get more people to see and engage with your posts or Page. This is great for building social proof (likes, comments, shares) and a community around your brand.
- **When to use:** To promote valuable content, build brand awareness, and increase the reach of important announcements.

**Conversion (Sales) Campaigns:**
- **Goal:** To drive valuable actions on your website, such as purchases, lead form submissions, or sign-ups.
- **Requirement:** You MUST have the Meta Pixel installed on your website for this to work. The Pixel feeds data back to Meta, allowing it to track conversions and optimize your campaign to find more people likely to convert.
- **Optimization:** The campaign's AI will learn from the users who convert and actively seek out similar users to show your ads to.`
            },
            {
                title: 'Lead Generation: Forms, Funnels & Meta Auto-Chat',
                description: 'Capture leads directly on Meta platforms.',
                content: `**Lead Generation Objective:**
This objective allows you to collect information from potential customers without them ever having to leave Facebook or Instagram.

**Methods:**
- **Instant Forms:** When a user clicks your ad, a pre-filled form opens up within the app. They can confirm their details (name, email, phone) and submit them with a few taps. This low-friction process leads to a high completion rate.
- **Messenger/Instagram Direct:** You can run ads that start a conversation in Messenger or Instagram DM. You can set up an automated series of questions (Auto-Chat) to qualify the lead before a human sales representative takes over.

**Lead Funnel:**
Once you capture a lead, you need a process to nurture them. This often involves automatically sending the lead data to your CRM or Email Marketing software to start a follow-up sequence.`
            },
            {
                title: 'Facebook Business Manager & Ads Manager Essentials',
                description: 'Properly set up and manage your business assets.',
                content: `**Meta Business Manager (now Business Suite):**
- **What it is:** A central hub to manage all your business assets, including your ad accounts, Facebook Pages, Instagram accounts, Pixels, and Catalogs.
- **Why it's essential:**
    - It keeps your personal profile separate from your business activities.
    - It allows you to grant different levels of access (e.g., employee, analyst, admin) to team members or agencies without giving them ownership of your assets.
    - It's a requirement for accessing advanced features.

**Best Practices:**
- Always set up a Business Manager account for your business.
- Use two-factor authentication for security.
- Regularly review user permissions.`
            },
            {
                title: 'Facebook Pixel: Installation & Integration Methods',
                description: 'Install the tracking code that powers conversion advertising.',
                content: `The Meta Pixel is a small piece of code that you place on your website. It's the bridge that connects your website activity with your Meta ad campaigns.

**What it Does:**
- **Tracks Conversions:** It reports when someone takes an action on your website (like a purchase) after seeing your ad.
- **Enables Optimization:** It provides the data Meta's AI needs to optimize your ads for conversions.
- **Allows for Retargeting:** It lets you build audiences of people who have visited your website, so you can show them ads later.

**Installation Methods:**
1. **Partner Integration:** If you use a platform like Shopify, WooCommerce, or Wix, they often have a simple, one-click integration.
2. **Manual Installation:** You copy the Pixel base code and paste it into the header section of your website's code.
3. **Google Tag Manager:** For more advanced users, you can deploy the Pixel via GTM.`
            }
        ],
        caseStudy: [{ name: 'Royal Enfield', logoUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/5/58/Royal_Enfield_logo.svg/2560px-Royal_Enfield_logo.svg.png', isDarkModeInverted: true, height: '24px' }],
        quiz: [
            {id: 131, question: "What is the main benefit of Campaign Budget Optimization (CBO)?", answer: "It automatically allocates more budget to the best-performing ad sets, improving overall campaign efficiency."},
            {id: 132, question: "What is required to run a 'Sales' (Conversion) campaign on Meta?", answer: "The Meta Pixel must be correctly installed on your website."}
        ],
        dailyTask: {id: 13, text: 'Outline an A/B test for a Facebook ad. What variable would you test and what is your hypothesis?', completed: false},
        dailyActivity: {id: 13, title: 'Lead Form Creation', description: 'Inside Ads Manager, go through the process of creating a mock Instant Form for lead generation. What questions would you ask for a real estate agent?'},
      },
      {
        id: 14,
        title: 'Meta Ads Conversion Tracking',
        topics: [
            {
                title: 'Live Pixel Tracking & Troubleshooting',
                description: 'Ensure your Pixel is firing correctly using the Events Manager.',
                content: `Once the Pixel is installed, you need to verify it's working.

**Events Manager:**
This is the section within Meta Business Suite where you can view all the data your Pixel is sending.

**Key Tools for Troubleshooting:**
- **Meta Pixel Helper:** A free Chrome extension that you can use on your own website. It shows you if a Pixel is installed, if it's firing correctly, and if there are any errors.
- **Test Events Tool:** Located within the Events Manager, this tool allows you to interact with your website in real-time and see the corresponding events show up in the dashboard, confirming that tracking is working as expected.`
            },
            {
                title: 'Pixel Integration via Partner Tools & Conversion API (Stape.io)',
                description: 'Enhance your tracking with server-side solutions.',
                content: `**The Problem with Browser-Side Pixels:**
The standard Meta Pixel relies on browser cookies. It can be blocked by ad blockers, browser privacy settings (like Apple's iOS 14+ App Tracking Transparency), and network issues. This leads to lost data.

**The Solution: Conversions API (CAPI):**
- **What it is:** CAPI allows you to send conversion data from your website's *server* directly to Meta's server. This is a more reliable and secure connection that bypasses browser-level restrictions.
- **Result:** You can capture more conversion data, which leads to better ad optimization and reporting.

**How to Implement CAPI:**
- **Partner Integrations:** Platforms like Shopify have native CAPI integrations.
- **Server-Side Tagging (e.g., Stape.io):** Tools like Stape.io provide an easy-to-use interface to set up a server-side tagging container. This is a popular method that gives you more control and can be more cost-effective than other solutions.`
            },
            {
                title: 'Custom Audiences & Meta Source Audiences',
                description: 'Create powerful audiences from your own data.',
                content: `Custom Audiences are your most valuable targeting groups because they are made up of people who have already shown interest in your business.

**Types of Custom Audiences:**
- **From Your Website:** Create audiences of people who have visited specific pages, spent a certain amount of time on your site, or completed an action (like adding to cart). This is the foundation of retargeting.
- **From a Customer List:** Securely upload a list of customer emails or phone numbers. Meta will match this data to user profiles to create an audience.
- **From Meta Sources:** Create audiences of people who have engaged with your Facebook Page, watched your videos, or interacted with your Instagram profile.`
            },
            {
                title: 'Lookalike Audiences: Creation, Types & Usage',
                description: 'Find new customers who are similar to your best existing ones.',
                content: `Lookalike Audiences are one of Meta's most powerful targeting tools.

**How it Works:**
1. You provide a "source" audience (e.g., a Custom Audience of your past purchasers).
2. You select a country and an audience size (from 1% to 10% of the country's population).
3. Meta's AI analyzes the characteristics of your source audience and finds new people in your target country who share those same characteristics.

**Usage:**
- **Size:** A 1% Lookalike is smaller and most closely matches your source audience. A 10% Lookalike is broader. It's common to test different percentages against each other.
- **Source Quality:** The quality of your Lookalike Audience depends entirely on the quality of your source. A Lookalike based on your best, high-value customers will perform much better than one based on all website visitors.`
            },
            {
                title: 'Custom Conversion Audiences & Their Application',
                description: 'Create and use custom events for tracking and targeting.',
                content: `**Standard vs. Custom Conversions:**
- **Standard Events:** These are the predefined actions that Meta recognizes, such as 'Purchase', 'AddToCart', 'Lead'.
- **Custom Conversions/Events:** What if you want to track an action that isn't standard, like a "Request a Demo" button click or a "Downloaded PDF" action? You can create a custom conversion for it.

**How to Create a Custom Conversion:**
You can create a custom conversion based on a URL rule. For example, if everyone who signs up for your newsletter lands on a "thank-you.html" page, you can create a custom conversion called "Newsletter Signup" for everyone who visits that specific URL.

**Application:**
Once created, you can use this custom conversion as the optimization goal for your campaigns and build custom audiences of people who have completed that specific action.`
            }
        ],
        caseStudy: [{ name: 'AJIO', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Ajio_logo.svg/1200px-Ajio_logo.svg.png', height: '32px' }],
        quiz: [
            {id: 141, question: "What problem does the Conversions API (CAPI) solve?", answer: "It creates a more reliable server-to-server data connection that bypasses browser-level ad blockers and privacy settings, leading to more accurate tracking."},
            {id: 142, question: "What is a Lookalike Audience?", answer: "An audience Meta builds by finding new people who share the same characteristics as an existing 'source' audience you provide (like your best customers)."}
        ],
        dailyTask: {id: 14, text: 'Brainstorm 3 different Custom Audiences you could create for an e-commerce website.', completed: false},
        dailyActivity: {id: 14, title: 'Audience Strategy', description: 'You have a Custom Audience of people who purchased in the last 180 days. How would you use this audience? How would you use a Lookalike of this audience?'},
      },
      {
        id: 15,
        title: 'Meta Ads Reporting',
        topics: [
            {
                title: 'Campaign Performance Analysis & Optimization with AI Tools',
                description: 'Understand key metrics and how to interpret them for better results.',
                content: `Analyzing your ad performance is crucial for optimization.

**Key Metrics to Monitor:**
- **CPC (Cost Per Click):** How much you pay for a single click.
- **CTR (Click-Through Rate):** The percentage of people who saw your ad and clicked on it. A high CTR indicates a compelling ad.
- **CPM (Cost Per 1,000 Impressions):** How much it costs for your ad to be seen 1,000 times.
- **CPA (Cost Per Acquisition/Action):** How much it costs to get one conversion (e.g., a sale or lead). This is often your most important metric.
- **ROAS (Return On Ad Spend):** (Total Revenue from Ads) / (Total Ad Spend). A ROAS of 3x means you made $3 for every $1 you spent.

**Using Ads Manager Reporting:**
- **Customize Columns:** Tailor your reporting dashboard to show the metrics that matter most to you.
- **Breakdowns:** Analyze performance by age, gender, placement, or device to find optimization opportunities. For example, you might find that your ads perform much better on Instagram Stories than on the Facebook feed.`
            },
            {
                title: 'Rule-Based & Creative Automation in Ad Campaigns',
                description: 'Set up automated rules to manage your campaigns efficiently.',
                content: `**Automated Rules:**
- **What they are:** You can create "if-then" rules in Ads Manager that automatically take action on your campaigns, ad sets, or ads.
- **Examples of Rules:**
    - "If CPA for an ad set goes above $50, then pause that ad set."
    - "If frequency goes above 3 in the last 7 days, then turn off the ad."
    - "Increase the budget by 10% every day for ad sets with a ROAS above 4x."
- **Benefit:** Rules help you manage your account 24/7, protecting you from overspending and scaling your winners automatically.

**Creative Automation (Dynamic Creative):**
As mentioned before, this feature allows you to upload multiple creative elements (images, headlines, etc.), and Meta's system will automatically create and test combinations, saving you the time of manually creating dozens of ad variations.`
            },
            {
                title: 'End-to-End Campaign Execution on Meta & Instagram',
                description: 'A summary of the entire campaign workflow from start to finish.',
                content: `A typical campaign workflow looks like this:

1.  **Strategy & Planning:** Define goals, target audience, and budget. Conduct competitor research.
2.  **Setup:**
    - Choose the correct campaign objective in Ads Manager.
    - Build your audiences (Custom, Lookalike, Interest-based).
    - Set your budget and schedule.
    - Choose your placements (or use Advantage+ placements).
3.  **Creative Development:** Design your images/videos and write your ad copy.
4.  **Launch:** Publish the campaign.
5.  **Monitoring (Learning Phase):** For the first few days, let the campaign run without making major changes. Meta's AI is in a "learning phase," figuring out the best way to deliver your ads.
6.  **Analysis & Optimization:** After the learning phase, start analyzing your data. Use the "Breakdown" feature to find insights.
7.  **Scaling & Iteration:**
    - Pause underperforming ads and ad sets.
    - Gradually increase the budget for winning ad sets.
    - A/B test new creatives and audiences based on your findings.`
            },
            {
                title: 'Introduction to SEM & Google Ads',
                description: 'Bridge the gap between social advertising and search engine marketing.',
                content: `**SEM (Search Engine Marketing):** The practice of marketing a business using paid advertisements that appear on search engine results pages (SERPs). While Meta Ads is about *finding* people (discovery), SEM is about being *found* by people who are actively looking for you.

**Google Ads:**
- The world's largest SEM platform.
- **Key Difference:** You primarily target **keywords** (what people search for) instead of **audiences** (who people are).
- **Synergy with Meta Ads:** The two platforms work incredibly well together. You can use Meta Ads to build awareness and demand, and then use Google Ads to capture that demand when people search for your brand or products.`
            },
            {
                title: 'Google Ads Formats and Ad Placement Overview',
                description: 'Understand the different types of ads available in the Google ecosystem.',
                content: `Google offers a wide array of ad formats across different networks:

- **Search Ads:** Text-based ads that appear on the Google search results page.
- **Shopping Ads:** Product-focused ads that include an image and price, appearing on the search results page and the Shopping tab.
- **Display Ads:** Image or video ads that appear on websites and apps in the Google Display Network (GDN).
- **Video Ads (YouTube):** Skippable and non-skippable video ads that run before, during, or after YouTube videos.
- **Performance Max (PMax):** An all-in-one, AI-powered campaign type that runs ads across all of Google's networks (Search, Display, YouTube, Gmail, Discover) from a single campaign.`
            }
        ],
        caseStudy: [{ name: 'boAt', logoUrl: 'https://cdn.shopify.com/s/files/1/0057/8938/4802/files/boat_logo_small.png', isDarkModeInverted: true, height: '24px' }],
        quiz: [
            {id: 151, question: "What does ROAS stand for, and what does it measure?", answer: "Return On Ad Spend. It measures the total revenue generated for every dollar spent on advertising."},
            {id: 152, question: "What is the primary difference in targeting between Meta Ads and Google Search Ads?", answer: "Meta primarily targets audiences (based on who they are), while Google Search primarily targets keywords (based on what they are searching for)."}
        ],
        dailyTask: {id: 15, text: 'In Ads Manager, create a custom report for a mock campaign, adding columns for ROAS, CPA, and CTR.', completed: false},
        dailyActivity: {id: 15, title: 'Automated Rule Idea', description: 'Write down one automated rule you think would be useful for an e-commerce store running Meta ads.'},
      },
      {
        id: 16,
        title: 'Google Search Ads',
        topics: [
            {
                title: 'Ad Objectives and Bid Strategies',
                description: 'Align your bidding with your campaign goals.',
                content: `In Google Ads, your bid strategy tells Google how you want to bid in ad auctions. The right strategy depends on your objective.

**Common Objectives & Bid Strategies:**
- **For Conversions:** (e.g., sales, leads)
    - **Maximize Conversions:** Google's AI will try to get the most conversions possible within your budget.
    - **Target CPA (Cost Per Action):** You tell Google how much you're willing to pay for a conversion, and it will try to hit that average.
- **For Clicks:** (e.g., driving traffic)
    - **Maximize Clicks:** Google will try to get the most clicks possible within your budget.
- **For Impressions:** (e.g., brand awareness)
    - **Target Impression Share:** You tell Google you want your ads to show up a certain percentage of the time for your target keywords.`
            },
            {
                title: 'AI-Powered Search Campaign Setup (Maximize Performance)',
                description: 'Learn about modern, AI-driven campaign types like Performance Max.',
                content: `**Performance Max (PMax):**
This is Google's most advanced, AI-powered campaign type.
- **How it works:** You provide Google with your conversion goals, budget, and "asset groups" (which include headlines, descriptions, images, logos, and videos).
- **Google's AI does the rest:** It automatically creates and serves ads across all of Google's channels (YouTube, Display, Search, Discover, Gmail, Maps) to find converting customers wherever they are.
- **Best For:** E-commerce, lead generation, and advertisers who want to leverage Google's AI to its fullest extent.

**Responsive Search Ads (RSAs):**
This is the standard ad type for search campaigns.
- **How it works:** You provide up to 15 headlines and 4 descriptions. Google's AI then mixes and matches them to create the best ad combination for each individual search query.`
            },
            {
                title: 'Keyword Importance and Match Types in SEM',
                description: 'Control which searches trigger your ads.',
                content: `Keywords are the foundation of search campaigns. Match types give you control over how closely a user's search query must match your keyword.

**The Three Main Match Types:**
1.  **Broad Match:**
    - **Syntax:** 'running shoes'
    - **What it does:** Your ad may show for searches that are related to your keyword, including synonyms and related concepts. It provides the widest reach but the least control.
    - **Example:** Could show for "marathon sneakers" or "best trail running footwear."

2.  **Phrase Match:**
    - **Syntax:** '"running shoes"'
    - **What it does:** Your ad may show for searches that include the meaning of your keyword. It's a balance between reach and control.
    - **Example:** Could show for "best 'running shoes' for men" or "'running shoes' sale."

3.  **Exact Match:**
    - **Syntax:** '[running shoes]'
    - **What it does:** Your ad may show for searches that have the same meaning or intent as your keyword. It provides the most control but the least reach.
    - **Example:** Could show for "'running shoes'" or "shoes for running."`
            },
            {
                title: 'Keyword Research Tools & Negative Keywords',
                description: 'Find the right keywords and exclude irrelevant traffic.',
                content: `**Keyword Research Tools:**
- **Google Keyword Planner:** The free, native tool within Google Ads. It provides search volume estimates and helps you discover new keyword ideas.
- **Third-Party Tools:** SEMrush, Ahrefs, and Moz offer more advanced features for analyzing keyword difficulty and competitor keywords.

**Negative Keywords:**
- **What they are:** A list of terms for which you *do not* want your ads to show. They are just as important as the keywords you target.
- **Why they are crucial:** They prevent you from wasting money on irrelevant clicks.
- **Example:** If you sell premium running shoes, you might add negative keywords like '-free', '-cheap', '-used' to filter out users who are not your target customers.`
            },
            {
                title: 'AI-Powered Ad Copywriting (GravityWrite)',
                description: 'Use AI to write effective and compelling ad copy.',
                content: `Writing compelling ad copy that fits within character limits is a skill. AI tools can greatly accelerate this process.

**How AI Helps:**
- **Generates Variations:** AI can quickly generate dozens of headlines and descriptions for your Responsive Search Ads.
- **Highlights Benefits:** You can prompt AI to focus on specific features and benefits of your product.
- **Includes Calls-to-Action:** AI can craft strong CTAs to encourage users to click.

**Tools:**
- **Google Ads Built-in AI:** Google is increasingly integrating generative AI directly into the ad creation process.
- **Third-Party Tools:** Platforms like Jasper, Copy.ai, and GravityWrite have specific templates designed for writing Google Ads copy.`
            },
            {
                title: 'Ad Extensions Setup (Sitelink, App, Call, Callout, Location, Price)',
                description: 'Enhance your ads with additional information to improve CTR.',
                content: `Ad extensions (now called Assets) are extra pieces of information that expand your ad, making it more useful to users and increasing your click-through rate (CTR). They come at no extra cost.

**Essential Extensions:**
- **Sitelinks:** Add additional links to specific pages on your website (e.g., "Men's Shoes," "About Us").
- **Callouts:** Highlight key benefits or features in short snippets (e.g., "Free Shipping," "24/7 Customer Support").
- **Structured Snippets:** Showcase specific aspects of your products or services (e.g., "Brands: Nike, Adidas, Puma").
- **Call Extension:** Adds your phone number to the ad, allowing mobile users to call you directly.
- **Location Extension:** Shows your business address, useful for driving foot traffic.
- **Price Extension:** Displays prices for specific products or services.`
            }
        ],
        caseStudy: [{ name: 'MakeMyTrip', logoUrl: 'https://img.etimg.com/thumb/msid-56534965,width-640,resizemode-4,imgsize-22421/makemytrip-ltd-.jpg', description: 'Keyword Research', height: '24px' }],
        quiz: [
            {id: 161, question: "What is the main difference between Phrase Match and Broad Match keywords?", answer: "Phrase Match requires the search to include the meaning of your keyword, offering more control, while Broad Match can show your ad for related topics, offering more reach."},
            {id: 162, question: "What is the primary benefit of using Ad Extensions (Assets)?", answer: "They make your ad larger and more informative, which typically increases the Click-Through Rate (CTR)."}
        ],
        dailyTask: {id: 16, text: 'Use Google Keyword Planner to find 5 keywords for a local bakery and identify 3 negative keywords.', completed: false},
        dailyActivity: {id: 16, title: 'Ad Extension Brainstorm', description: 'For an online clothing store, list at least 4 different Ad Extensions you would use and provide an example for each.'},
      },
      {
        id: 17,
        title: 'Google Display & Video Ads',
        topics: [
            {
                title: 'Video Campaign Goals and Subtypes',
                description: 'Understand the different objectives for YouTube advertising.',
                content: `When you create a video campaign, you choose a goal, and Google suggests the best campaign subtypes and ad formats to achieve it.

**Common Goals:**
- **Sales, Leads, Website Traffic:** These goals focus on driving conversions. The "Video conversion campaign" subtype is used, which often employs skippable in-stream ads with strong calls-to-action.
- **Product and brand consideration:** This goal encourages people to explore your products. It uses formats like in-feed video ads.
- **Brand awareness and reach:** This goal aims to show your ad to a broad audience. It uses efficient formats like bumper ads (6-second unskippable) and skippable in-stream ads.`
            },
            {
                title: 'Video Ads Network and Frequency Capping',
                description: 'Control where your video ads appear and how often.',
                content: `**Video Ad Networks:**
This refers to where your video ads can be shown:
1.  **YouTube Search results:** Your video appears as a result when someone searches on YouTube.
2.  **YouTube videos:** Your ad appears before, during, or after other videos on YouTube (in-stream ads).
3.  **Google video partners:** Your ads appear on a network of other websites and apps outside of YouTube.

**Frequency Capping:**
- **What it is:** A setting that limits the number of times an individual user sees your ad within a specific time period (e.g., no more than 3 impressions per day).
- **Why it's important:** It prevents "ad fatigue," where users get annoyed from seeing your ad too many times, which can lead to negative brand perception and wasted ad spend.`
            },
            {
                title: 'YouTube Ads Bid Strategies',
                description: 'Learn how to bid for video ad placements.',
                content: `Bidding for video ads is different from search ads.

**Common Bid Strategies:**
- **CPV (Cost Per View):** You pay when a user watches 30 seconds of your video ad (or the full duration if it's shorter) or interacts with it, whichever comes first. This is common for skippable in-stream ads.
- **CPM (Cost Per 1,000 Impressions):** You pay for every 1,000 times your ad is shown. This is used for awareness campaigns, like bumper ads.
- **Target CPA (Cost Per Action):** You pay for conversions. This is the focus of video conversion campaigns, where the goal is to drive actions on your website.`
            },
            {
                title: 'Ad Scheduling for Video Campaigns',
                description: 'Show your ads at the most effective times.',
                content: `Just like with search ads, you can schedule your video campaigns to run only during specific hours of the day or days of the week.

**Why Use Ad Scheduling?**
- **Budget Efficiency:** If you know your target audience is most active in the evenings, you can concentrate your budget during those hours.
- **Relevance:** For a B2B audience, it might make sense to run ads only during business hours (e.g., Monday-Friday, 9am-5pm).
- **Reporting Insights:** You can analyze your campaign performance by time of day to discover when your conversion rates are highest and adjust your schedule accordingly.`
            },
            {
                title: 'Creating Video Ad Sequences',
                description: 'Tell a story over a series of ads shown to a user.',
                content: `Ad sequencing allows you to show people a series of videos in an order that you define. This is a powerful storytelling tool.

**How it Works:**
- You create a sequence of "steps." Each step has a video ad and a condition for moving to the next step (e.g., after the user gets an impression or a view of the current video).
- **Example Sequence:**
    1.  **Step 1:** Show a 15-second ad introducing a problem.
    2.  **Step 2 (if user watched Step 1):** Show a 30-second ad demonstrating your product as the solution.
    3.  **Step 3 (if user watched Step 2):** Show a 6-second ad with a strong call-to-action and a special offer.

**Benefit:** This approach allows you to build a narrative and guide a user through the marketing funnel in a structured way.`
            },
            {
                title: 'Storytelling with Video Ads',
                description: 'Craft compelling narratives that capture attention.',
                content: `Effective video ads tell a story. A classic storytelling framework for ads is the **Hook, Story, Offer**.

- **Hook (First 3-5 seconds):** You MUST grab the viewer's attention immediately to prevent them from skipping. Use a surprising visual, ask a compelling question, or present a relatable problem.
- **Story (Middle):** This is the main part of your video. It should be engaging, provide value, demonstrate your product, and build a connection with the viewer.
- **Offer (End):** End with a clear and compelling call-to-action (CTA). Tell the viewer exactly what you want them to do next (e.g., "Click the link to shop now," "Subscribe to our channel").`
            },
            {
                title: 'Conversion Actions: Setup and Integration',
                description: 'Set up conversion tracking for your Google Ads account.',
                content: `A "conversion action" is a specific user action that you've defined as valuable to your business, such as a purchase or a contact form submission.

**How to Set Up:**
1.  **Define the Action:** In Google Ads, go to Tools & Settings > Conversions > New conversion action.
2.  **Choose the Source:** For a website, you'll choose "Website."
3.  **Set up the Tag:** Google will give you a piece of code called the Google Tag. You need to install this tag on every page of your website. This is often done using Google Tag Manager (GTM).
4.  **Create Event Snippets:** For specific actions (like a purchase), you'll add an "event snippet" to the specific page (e.g., the "thank you for your order" page) to tell Google a conversion has occurred.`
            },
            {
                title: 'GTM for Conversion Tracking',
                description: 'Use Google Tag Manager to manage your tracking codes.',
                content: `**Google Tag Manager (GTM):**
- **What it is:** A free tool from Google that allows you to manage and deploy marketing tags (snippets of code or tracking pixels) on your website without having to modify the code.
- **Why use it:**
    - **Centralization:** Manage all your tags (Google Analytics, Google Ads, Meta Pixel, etc.) in one place.
    - **Speed & Flexibility:** Marketing teams can add or update tags quickly without needing a developer.
    - **Advanced Tracking:** GTM makes it easier to set up tracking for clicks, form submissions, and other complex user interactions using "Triggers" and "Variables."`
            },
            {
                title: 'Using Conversion Linker Effectively',
                description: 'Ensure accurate conversion measurement across browsers.',
                content: `**The Problem:** Some browsers have privacy features that can restrict how cookies work, making it difficult to measure conversions accurately when a user clicks an ad and then converts on your website.

**The Solution: Conversion Linker Tag:**
- **What it is:** A specific tag in Google Tag Manager.
- **What it does:** It stores ad click information in first-party cookies on your domain. This makes the data more durable and ensures that conversions can be attributed correctly even with browser privacy restrictions.
- **Best Practice:** The Conversion Linker tag should be deployed on all pages of your website via GTM.`
            }
        ],
        caseStudy: [{ name: 'LODHA', logoUrl: 'https://www.lodhagroup.in/static/img/lodha-logo-blue.png', height: '32px' }],
        quiz: [
            {id: 171, question: "What is 'frequency capping' and why is it used?", answer: "It limits how many times a single user sees your ad in a given period to prevent ad fatigue and wasted spend."},
            {id: 172, question: "What is the primary benefit of using Google Tag Manager (GTM)?", answer: "It allows you to manage and deploy all your marketing and tracking tags from one central location without needing to edit the website's code directly."}
        ],
        dailyTask: {id: 17, text: 'Create a 3-step video ad sequence on paper for a fictional product launch.', completed: false},
        dailyActivity: {id: 17, title: 'Video Ad Hook', description: 'Watch 5 YouTube pre-roll ads. Write down the "hook" for each one. What did they do in the first 5 seconds to try and keep your attention?'},
      },
      {
        id: 18,
        title: 'Conversion Tracking',
        topics: [
            {
                title: 'Remarketing in Google Ads: Overview and Benefits',
                description: 'Reach users who have previously interacted with your website.',
                content: `Remarketing (or retargeting) is the practice of showing ads to people who have already visited your website or used your app.

**Why it's so Effective:**
- **Warm Audience:** These users are already familiar with your brand, making them much more likely to convert than cold traffic.
- **Higher Conversion Rates:** Remarketing campaigns typically have higher CTRs and conversion rates.
- **Increased ROI:** Because conversion rates are higher, the return on ad spend is often significantly better.

**How it Works:**
The Google Tag on your website adds visitors to your remarketing audience lists. You can then target these lists with specific ads on the Google Display Network and YouTube.`
            },
            {
                title: 'Audience Manager and List Creation',
                description: 'Create and manage your remarketing audiences in Google Ads.',
                content: `**Audience Manager:**
This is the central hub in Google Ads for creating and managing your audiences.

**Types of Remarketing Lists You Can Create:**
- **All Visitors:** A list of everyone who has visited your website.
- **Visitors of a specific page:** Target people who viewed a particular product or service page.
- **Users who did not complete a conversion:** A powerful list of "cart abandoners" or people who started a form but didn't finish.
- **Users who completed a conversion:** You can use this list for upselling or to *exclude* them from future ads for the same product.

You can set the "membership duration" for these lists, typically from 30 to 90 days.`
            },
            {
                title: 'Linking GA4 with Google Ads',
                description: 'Share audiences and conversion data between Analytics and Ads.',
                content: `Linking your Google Analytics 4 (GA4) property with your Google Ads account is a critical step for advanced tracking and audience creation.

**Key Benefits:**
1.  **Import GA4 Conversions:** You can track conversions in GA4 (which has more flexible event-based tracking) and import them into Google Ads for campaign optimization.
2.  **Build Google Ads Audiences from GA4 Data:** GA4 allows you to create highly specific audiences (e.g., "users who have purchased more than twice" or "users who have viewed 3 blog posts and then watched a video"). You can then use these sophisticated audiences in your Google Ads campaigns.
3.  **See Google Ads Data in GA4:** View your campaign performance data alongside all your other website behavior data within GA4 reports.`
            },
            {
                title: 'Implementing Remarketing Audiences in Campaigns',
                description: 'Add your created audiences to your campaigns for targeting.',
                content: `Once you've created your remarketing lists, you need to apply them to your campaigns.

**Two Main Settings:**
1.  **Targeting:**
    - This setting *restricts* your ads to only show to people on your selected audience list.
    - **Use Case:** A Display campaign with ads that say "Come Back! Here's 10% Off" should be *targeted* only to your "Cart Abandoners" list.

2.  **Observation:**
    - This setting does *not* restrict who sees your ads, but it allows you to see how people on your audience list perform and lets you set different bids for them.
    - **Use Case:** In a Search campaign, you can add your "All Visitors" list as an *observation* audience and bid 25% higher for them, since you know they are more likely to convert.`
            },
            {
                title: 'Shopping Ads Setup with Google Merchant Center',
                description: 'Get your products listed on Google Shopping.',
                content: `**Google Merchant Center (GMC):**
- **What it is:** A platform where you upload your product data (title, price, image, description, etc.). GMC is the source of truth for your products.

**The Process:**
1.  **Create a Product Feed:** This is a file (like a spreadsheet or XML file) that contains all the information about your products in a structured format. Most e-commerce platforms like Shopify can generate this for you automatically.
2.  **Upload the Feed to GMC:** Submit your product feed to your Merchant Center account.
3.  **Link GMC to Google Ads:** Connect your Merchant Center and Google Ads accounts.
4.  **Create a Shopping Campaign:** In Google Ads, you can now create a Standard Shopping or Performance Max campaign, which will pull the product data from your GMC account to create visual Shopping ads.`
            },
            {
                title: 'Product Listing and Linking Merchant Center',
                description: 'Ensure your product data is accurate and optimized.',
                content: `The quality of your product feed is critical for Shopping Ad success.

**Key Optimization Tips:**
- **Product Titles:** This is the most important field. Be descriptive and include keywords like brand, product type, color, and size. (e.g., "Nike Air Zoom Pegasus 39 Men's Running Shoe Blue Size 10").
- **High-Quality Images:** Use clear, professional images with a white background.
- **Accurate Pricing & Availability:** Ensure the data in your feed always matches the data on your website. Mismatches can get your products disapproved.
- **GTINs (Barcodes):** Provide accurate Global Trade Item Numbers (like UPCs) for your products whenever possible.`
            },
            {
                title: 'Performance Max Campaign with AI: Setup and Advantages',
                description: 'Go beyond standard campaigns with Google\'s all-in-one solution.',
                content: `Performance Max (PMax) is the evolution of Shopping and Local campaigns, leveraging AI to run ads across all of Google's inventory.

**Advantages:**
- **Maximum Reach:** Your ads can appear on Search, Shopping, Display, YouTube, Discover, Gmail, and Maps.
- **AI-Powered Optimization:** Google's AI automates bidding and targeting to find the most efficient path to your conversion goals.
- **Simplified Management:** You manage one campaign instead of separate campaigns for each channel.

**Setup:**
- You provide **Asset Groups** (headlines, descriptions, images, videos, logos).
- You provide **Audience Signals** (like your remarketing lists and custom audiences) to help the AI learn faster who your target customer is. The AI will use these signals as a starting point but will go beyond them to find new customers.`
            },
            {
                title: 'Demand Campaign Configuration',
                description: 'Drive consideration and action with visually-rich ads on YouTube, Discover, and Gmail.',
                content: `**Demand Gen Campaigns:**
This is a newer, upper-to-mid funnel campaign type focused on driving demand and consideration.

**Key Features:**
- **Visually Focused:** It's designed for visually engaging platforms like the YouTube Home and Watch Next feeds, the Google Discover feed, and Gmail.
- **Audience-Centric:** It relies heavily on audience targeting, including Lookalike segments similar to Meta's.
- **Ad Formats:** Uses image ads, short-form video ads, and carousels.

**When to Use It:**
- To reach new, relevant audiences and build interest in your products before they even start searching.
- It's a great way to fill the top of your marketing funnel, working in tandem with Search and PMax campaigns that capture existing demand.`
            }
        ],
        caseStudy: [
            { name: 'WINZO', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/WinZO_Games_logo.svg/2560px-WinZO_Games_logo.svg.png', height: '24px' }, 
            { name: 'policybazaar.com', logoUrl: 'https://static.pbcdn.in/cdn/images/new-home/logopb.svg', height: '24px' }
        ],
        quiz: [
            {id: 181, question: "What is the main benefit of linking your Google Analytics 4 and Google Ads accounts?", answer: "It allows you to import more sophisticated audiences and conversion goals from GA4 into Google Ads for better targeting and optimization."},
            {id: 182, question: "What is the primary difference between the 'Targeting' and 'Observation' settings for audiences?", answer: "'Targeting' restricts ads to ONLY that audience, while 'Observation' shows ads normally but allows you to bid differently for that audience."}
        ],
        dailyTask: {id: 18, text: 'Create a remarketing strategy on paper. Define two audience lists and the ad message you would show to each.', completed: false},
        dailyActivity: {id: 18, title: 'Shopping Ad Title', description: 'Write an optimized product title for a Google Shopping ad for a pair of "red Nike running shoes, size 9".'},
      }
    ]
  },
  {
    id: 5,
    title: 'Milestone 5',
    duration: '2 weeks',
    longTitle: 'Marketing Automation & AI Agents',
    description: "This milestone turns you into a future-ready marketer with hands-on mastery in automation, AI agents, Email, and WhatsApp marketing. You'll build real marketing workflows using tools like n8n, Mailchimp, and Interakt, and automate campaigns end-to-end. Plus, you'll learn freelancing systems to pitch clients, build your portfolio, and start monetizing your skills.",
    stats: {
      liveSessions: 6,
      caseStudies: 2,
      cheatSheets: 2,
      quizzes: 2,
    },
    modules: [
      {
        id: 19,
        title: 'Email Marketing, WhatsApp Marketing, & Freelancing',
        topics: [
          { title: 'Basics of email & WhatsApp marketing', description: 'Learn the core principles of direct messaging campaigns.', content: 'Content goes here.' },
          { title: 'Audience building & segmentation', description: 'Strategies for growing and segmenting your contact lists.', content: 'Content goes here.' },
          { title: 'Writing high-converting email & WhatsApp messages', description: 'Craft compelling copy that drives action.', content: 'Content goes here.' },
          { title: 'Campaign setup & automation (Mailchimp & Interakt)', description: 'Hands-on guide to setting up automated campaigns.', content: 'Content goes here.' },
          { title: 'Performance tracking & optimization', description: 'Measure your results and improve your campaigns.', content: 'Content goes here.' },
          { title: 'WhatsApp Business API & broadcast workflows', description: 'Leverage the WhatsApp API for scalable marketing.', content: 'Content goes here.' },
          { title: 'Freelancing platform setup & profile optimization', description: 'Create a winning profile on platforms like Upwork.', content: 'Content goes here.' },
          { title: 'Niche selection, pricing & proposal writing', description: 'Define your services and write proposals that win clients.', content: 'Content goes here.' },
          { title: 'Portfolio building & client-winning strategies', description: 'Build a portfolio that showcases your skills and attracts clients.', content: 'Content goes here.' },
        ],
        caseStudy: [
            { name: 'Lenskart', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Lenskart_New_Logo.svg/2560px-Lenskart_New_Logo.svg.png', height: '20px', isDarkModeInverted: true },
        ],
        quiz: [{id: 191, question: "What is a primary benefit of segmenting an email list?", answer: "It allows for more personalized and relevant communication, which typically leads to higher engagement and conversion rates."}],
        dailyTask: {id: 19, text: 'Draft a short outreach proposal for a freelance gig based on a hypothetical client brief.', completed: false},
        dailyActivity: {id: 19, title: 'Freelance Profile Review', description: 'Review a top-rated freelancer\'s profile on Upwork in your niche. What makes their profile effective?'},
      },
      {
        id: 20,
        title: 'AI Agents & Automation Workflow',
        topics: [
          { title: 'Introduction to n8n & AI-powered workflows', description: 'Understand the power of no-code automation tools.', content: 'Content goes here.' },
          { title: 'No-code automation fundamentals (Triggers, Actions, Nodes)', description: 'Learn the basic building blocks of any automation.', content: 'Content goes here.' },
          { title: 'Build your first automation (form → Google Sheets)', description: 'A practical, hands-on project to connect two apps.', content: 'Content goes here.' },
          { title: 'Multi-step workflows & branching logic (If/Else)', description: 'Create more complex automations that can make decisions.', content: 'Content goes here.' },
          { title: 'Data mapping, variables & expressions', description: 'Learn how to pass data between different steps in your workflow.', content: 'Content goes here.' },
          { title: 'Integrating marketing tools & email automation', description: 'Connect your favorite marketing tools into a seamless system.', content: 'Content goes here.' },
          { title: 'Error handling, debugging & workflow monitoring', description: 'Learn how to find and fix problems in your automations.', content: 'Content goes here.' },
          { title: 'Real marketing automation projects & templates', description: 'Explore pre-built templates for common marketing tasks.', content: 'Content goes here.' },
        ],
        caseStudy: [
            { name: 'Ooredoo', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Ooredoo_logo.svg/2560px-Ooredoo_logo.svg.png', height: '24px' },
            { name: 'n8n', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/N8n-logo.svg/2560px-N8n-logo.svg.png', height: '24px', isDarkModeInverted: true },
        ],
        quiz: [{id: 201, question: "In no-code automation, what is a 'trigger'?", answer: "A 'trigger' is the initial event that starts an automated workflow, such as a new form submission or a new email received."}],
        dailyTask: {id: 20, text: 'On paper, map out a simple 3-step automation for a marketing task (e.g., saving a new lead to a spreadsheet).', completed: false},
        dailyActivity: {id: 20, title: 'Explore n8n Templates', description: 'Visit the n8n.io website and explore their workflow templates. Find one marketing automation that you find interesting.'},
      },
    ],
  },
];