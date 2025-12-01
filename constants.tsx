import { Project, Experience, SkillData, Achievement } from './types';
import { Trophy, Medal, Star } from 'lucide-react';
import React from 'react';

export const NAV_LINKS = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: 1,
    role: "Deep Learning Researcher",
    company: "Amity University Bengaluru",
    duration: "2023 - Present",
    description: [
      "Leading UAV Computer Vision Project using CNNs for real-time object recognition.",
      "Conducting research on graph link prediction using graph representation learning techniques.",
      "Optimizing models for edge deployment on drone hardware."
    ],
    tech: ["PyTorch", "TensorFlow", "OpenCV", "Graph Neural Networks"]
  },
  {
    id: 2,
    role: "Humanoid Robot Creator",
    company: "Independent Research",
    duration: "2022 - 2023",
    description: [
      "Designed and built a Humanoid Receptionist Robot from scratch.",
      "Implemented speech recognition, facial detection, and LLM-based conversational capabilities.",
      "Integrated servo control systems for realistic head and arm movements."
    ],
    tech: ["Python", "Raspberry Pi", "OpenAI API", "Servo Motors"]
  },
  {
    id: 3,
    role: "Founder & Developer",
    company: "Talonix - AI Music",
    duration: "2023",
    description: [
      "Developed an AI Music Generator engine using math and physics-based synthesis.",
      "Achieved real-time algorithmic music generation with low latency."
    ],
    tech: ["Python", "NumPy", "Audio Synthesis", "DSP"]
  },
  {
    id: 4,
    role: "Google Student Ambassador",
    company: "Google (Gemini AI)",
    duration: "2023 - Present",
    description: [
      "Evangelizing GenAI technologies and Gemini API to student communities.",
      "Organizing workshops and hackathons to foster AI adoption.",
      "Mentoring peers in implementing LLM solutions."
    ],
    tech: ["Gemini API", "Community Building", "Public Speaking"]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    title: "UAV Vision System",
    category: "Computer Vision",
    description: "Autonomous drone navigation system capable of identifying targets in complex environments.",
    techStack: ["Python", "YOLOv8", "ROS", "Jetson Nano"],
    github: "#"
  },
  {
    id: 2,
    title: "Link Prediction Research",
    category: "AI Research",
    description: "Novel approach to predicting edges in social and biological networks using GNNs.",
    techStack: ["PyTorch Geometric", "Python", "Latex"],
    link: "#"
  },
  {
    id: 3,
    title: "Breast Cancer Classification",
    category: "Healthcare AI",
    description: "High-accuracy classification model using KNN and ensemble methods on histopathology images.",
    techStack: ["Scikit-Learn", "Pandas", "Matplotlib"],
    github: "#"
  },
  {
    id: 4,
    title: "Talonix Music Engine",
    category: "Generative AI",
    description: "Algorithmic composition tool generating infinite ambient music streams based on user mood.",
    techStack: ["Python", "Audio Libs", "Streamlit"],
    link: "#"
  }
];

export const SKILL_DATA: SkillData[] = [
  { subject: 'Python', A: 95, fullMark: 100 },
  { subject: 'Deep Learning', A: 90, fullMark: 100 },
  { subject: 'Computer Vision', A: 85, fullMark: 100 },
  { subject: 'Robotics', A: 80, fullMark: 100 },
  { subject: 'Generative AI', A: 88, fullMark: 100 },
  { subject: 'C++', A: 75, fullMark: 100 },
];

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    id: 1,
    title: "3rd Place Winner",
    event: "Hackmatrix Hackathon, IIT Patna",
    rank: "National Level",
    icon: 'trophy'
  },
  {
    id: 2,
    title: "1st Runner-up",
    event: "SIH Internal Hackathon",
    rank: "Institutional",
    icon: 'medal'
  },
  {
    id: 3,
    title: "4th Place",
    event: "Nirmaan Hackathon",
    rank: "Regional",
    icon: 'star'
  }
];

export const ICON_MAP: Record<string, React.ReactNode> = {
  trophy: <Trophy className="w-8 h-8 text-yellow-400" />,
  medal: <Medal className="w-8 h-8 text-gray-300" />,
  star: <Star className="w-8 h-8 text-amber-600" />,
};
