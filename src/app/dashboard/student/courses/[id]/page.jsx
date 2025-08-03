'use client';
import { useParams } from 'next/navigation';

const dummyCourses = {
  '1': {
    title: 'Intro to Biology: The Foundation of Life 🌱',
    teacher: 'Mr. Kelvin',
    description: `Welcome to "Intro to Biology" – the ultimate beginner-friendly biology crash course! 💥

In this lesson, we’ll cover the **core fundamentals** of biology that every science student should master. Whether you're preparing for WAEC, JAMB, or just curious about life science, this video is packed with everything you need!

🌟 **What You'll Learn:**
- What is Biology? Why does it matter?
- The 7 characteristics of living things
- Cell structure & functions 🧫
- Differences between plants and animals
- A quick dive into ecosystems and environments

🕓 **Timestamps:**
00:00 - Intro  
01:15 - What is Biology?  
03:40 - Characteristics of Living Things  
07:00 - Cells 101  
10:25 - Plant vs Animal Cells  
14:50 - Intro to Ecosystems  
18:00 - Recap & Quick Quiz

📚 **Bonus Materials:**
Download the companion worksheet here → [biology-sheet.pdf]

👨‍🏫 Taught by Mr. Kelvin, WAEC-certified science teacher with over 10 years of experience in high school biology.

👍 If this helped you, don’t forget to like and save the course. More biology lessons coming soon!  
#Biology #WAECPrep #StudySmart
`,
    thumbnail: 'https://i.ytimg.com/vi/1oDaHRbIDH8/hqdefault.jpg',
    video: 'https://www.w3schools.com/html/mov_bbb.mp4',
    views: '5.3K',
    uploaded: '2 days ago',
  },

  '2': {
    title: 'WAEC English Made Easy ✍️',
    teacher: 'Mrs. Janet',
    description: `Welcome, students! 📚 In this lesson, we’ll break down how to smash your **WAEC English Language paper** with confidence and style!

📝 **What We’ll Cover:**
- How to write a WAEC-level essay
- Grammar tips most students forget
- Summary writing hacks
- How to answer comprehension questions
- Common WAEC mistakes to avoid

🔖 **Lesson Breakdown:**
00:00 - Welcome & Overview  
02:30 - Essay Types in WAEC  
07:10 - Comprehension Strategy  
11:00 - Grammar Check ✅  
14:40 - Summary Techniques  
18:00 - Mock Practice

🎁 **Bonus Guide:** Download the full WAEC English PDF + practice questions at [waec-english-guide.pdf]

👩‍🏫 Instructor: Mrs. Janet, 15+ years teaching WAEC English. She’s helped over 2,000 students pass on their first try!

❤️ Don't forget to share this with your study group!  
#WAEC #EnglishLanguage #ExamTips
`,
    thumbnail: 'https://i.ytimg.com/vi/09R8_2nJtjg/hqdefault.jpg',
    video: 'https://www.w3schools.com/html/movie.mp4',
    views: '2.1K',
    uploaded: '1 week ago',
  },

  '3': {
    title: 'Basic Algebra for Beginners ➗',
    teacher: 'Mr. James',
    description: `Yo math fam! 👨‍🏫 This is the only algebra video you’ll ever need to go from 🤯 to 😎.

In this beginner-friendly video, we’ll walk through what algebra really is, how to solve basic equations, and how to think mathematically for your WAEC & JAMB exams.

📌 **Topics Covered:**
- What is Algebra?
- Solving linear equations
- Understanding variables & constants
- Word problems explained step-by-step
- Practice Questions

🧠 **Chapters:**
00:00 - What is Algebra?  
03:12 - Variables, Constants & Coefficients  
06:45 - Solving Simple Equations  
11:00 - Word Problem Examples  
16:00 - Practice Questions & Review

📎 Worksheets & solutions: [algebra-practice.pdf]

👨‍🏫 Taught by Mr. James, your go-to math guy.

⚡ Don’t give up — practice makes progress.  
#MathsMadeEasy #WAEC #Algebra
`,
    thumbnail: 'https://i.ytimg.com/vi/K4TOrB7at0Y/hqdefault.jpg',
    video: 'https://www.w3schools.com/html/mov_bbb.mp4',
    views: '8.9K',
    uploaded: '4 days ago',
  },

  '4': {
    title: 'Introduction to Chemistry 🧪',
    teacher: 'Mrs. Ada',
    description: `Chemistry is 🔥! If you’ve ever wondered how reactions work or why atoms bond, this course is for you!

👩‍🔬 **Topics Covered:**
- What is chemistry?
- The structure of an atom
- Elements, compounds & mixtures
- Chemical equations (intro)
- States of matter

⏱️ **Timestamps:**
00:00 - Let’s Talk Chemistry  
01:40 - Atom Basics  
06:00 - The Periodic Table  
09:20 - Molecules & Compounds  
13:10 - Balancing Equations  
16:50 - Physical vs Chemical Changes

📘 Worksheets & printable charts: [chem-basics-pack.pdf]

💡 Chemistry doesn't have to be hard — let’s break it down together.  
#ChemistryForBeginners #WAECScience #SmartStudy
`,
    thumbnail: 'https://i.ytimg.com/vi/eVTXPUF4Oz4/hqdefault.jpg',
    video: 'https://www.w3schools.com/html/movie.mp4',
    views: '3.2K',
    uploaded: '3 days ago',
  },

  '5': {
    title: 'Learn Geography with Maps 🌍',
    teacher: 'Mr. Tobi',
    description: `Hey explorers! 🌎 Let’s tour the world through maps and learn essential **geography skills** for your exams.

🗺️ **Topics in this Video:**
- Types of maps
- Map symbols and keys
- Latitude and longitude
- Reading scales & directions
- WAEC sample map questions

🕒 **Video Chapters:**
00:00 - Intro to Geography  
02:20 - Types of Maps  
06:00 - Reading a Map  
10:15 - Latitude & Longitude  
14:30 - Practice with WAEC Maps

🧾 Download PDF map exercises → [geo-map-drill.pdf]

Perfect for WAEC, BECE, and NECO prep.  
#Geography #WAECPrep #StudySmart
`,
    thumbnail: 'https://i.ytimg.com/vi/XmBnZn8hWSo/hqdefault.jpg',
    video: 'https://www.w3schools.com/html/mov_bbb.mp4',
    views: '1.4K',
    uploaded: '2 weeks ago',
  },

  '6': {
    title: 'Intro to Physics: Motion & Force ⚡️',
    teacher: 'Mrs. Bisi',
    description: `Physics doesn’t have to be scary 👀. In this lesson, we break down the **laws of motion and force** in the easiest way possible.

🧲 **Topics You’ll Learn:**
- Newton’s Laws of Motion
- Inertia & acceleration
- Velocity vs speed
- Simple force calculations
- Free fall & gravity

📊 **Lesson Flow:**
00:00 - What is Physics?  
02:45 - Motion in a Straight Line  
06:30 - Newton’s Laws Explained  
10:20 - Solving Force Problems  
14:00 - Gravity & Free Fall  
18:10 - Class Summary

🎯 Practice sheet: [motion-exercises.pdf]

Taught by Mrs. Bisi, your physics plug for WAEC success.  
#PhysicsMadeEasy #MotionAndForce #JAMB
`,
    thumbnail: 'https://i.ytimg.com/vi/wTcNtgA6gHs/hqdefault.jpg',
    video: 'https://www.w3schools.com/html/movie.mp4',
    views: '7.7K',
    uploaded: '5 days ago',
  },

  '7': {
    title: 'Master Essay Writing in WAEC 📘',
    teacher: 'Miss Funmi',
    description: `Struggling with your essays? 😩 Don't worry — this video will make you a WAEC writing machine 🧠

✍️ **You’ll Learn:**
- Essay structure that wins marks
- Common topics WAEC loves
- How to write catchy intros & conclusions
- Avoiding grammar traps
- Real essay sample breakdown

📖 **Chapters:**
00:00 - Essay Basics  
03:30 - 5 Paragraph Structure  
06:00 - Hooks & Strong Intros  
10:40 - Common WAEC Topics  
15:00 - Sample WAEC Essay

📘 Worksheet + Writing Templates: [waec-essays-guide.pdf]

After this video, you’ll never fear English essays again.  
#EssayWriting #WAECEnglish #GrammarHacks
`,
    thumbnail: 'https://i.ytimg.com/vi/ScMzIvxBSi4/hqdefault.jpg',
    video: 'https://www.w3schools.com/html/mov_bbb.mp4',
    views: '6.4K',
    uploaded: '6 days ago',
  },

  '8': {
    title: 'Computer Science Basics 💻',
    teacher: 'Mr. Tony',
    description: `Tech bros & babes 👩‍💻👨‍💻 this is your intro into the world of computing — no previous experience needed!

💻 **This Lesson Covers:**
- What is a computer?
- Hardware vs software
- Binary numbers
- Intro to programming
- Real-world tech examples

🧠 **Lesson Breakdown:**
00:00 - Welcome to Tech  
02:15 - History of Computers  
06:00 - What Makes Up a Computer  
09:30 - How Software Works  
13:00 - Binary Basics  
17:00 - Code Preview (HTML)

👨‍🏫 Mr. Tony brings tech to life in a fun & easy way.

#CodingForBeginners #ComputerScience #JAMBTechPrep
`,
    thumbnail: 'https://i.ytimg.com/vi/xsXYPoX7a1o/hqdefault.jpg',
    video: 'https://www.w3schools.com/html/movie.mp4',
    views: '10.3K',
    uploaded: '1 day ago',
  },
};


export default function StudentVideoDetail() {
  const { id } = useParams();
  const course = dummyCourses[id];

  if (!course) return <p className="text-center text-red-500">Course not found 😢</p>;

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-6">
      <div className="aspect-video w-full rounded-xl overflow-hidden shadow">
        <video controls className="w-full h-full object-cover">
          <source src={course.video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <h1 className="text-2xl font-bold text-gray-900">{course.title}</h1>

      <div className="text-sm text-gray-500 flex items-center justify-between">
        <span>{course.views} views • {course.uploaded}</span>
        <span className="font-medium">Uploaded by {course.teacher}</span>
      </div>

      <div className="bg-gray-100 p-4 rounded-lg text-gray-800">
        <p>{course.description}</p>
      </div>
    </div>
  );
}
