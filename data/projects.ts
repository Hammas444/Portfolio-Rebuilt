  import React from "react";
  import { Clock, Mountain, Zap } from "lucide-react";

  import type { AnimatedHikeCardProps, Stat } from "@/components/ProjectCard";

  export const projects: Omit<AnimatedHikeCardProps, "className">[] = [


{
      slug: "aithlete",
      title: "AIthlete",
      category: "Full Stack AI",
      ProjectPreviewImage: ["/p1.png"],
      ProjectDetailsImages: ["/p1.png", "/p2.png"],
      status : true,
      LiveLink : "https://ai-thlete-nu.vercel.app/",
      GithubLink : "https://github.com/Hammas444/AIthlete",
      skills : ["HTML", "CSS", "JavaScript","TypeScript", "Next.js", "Gemini", "NeonDB"],

      stats: [
        {
          icon: React.createElement(Clock, { className: "h-4 w-4" }),
          label: "~1 Week",
        },
        {
          icon: React.createElement(Mountain, { className: "h-4 w-4" }),
          label: "Fitness",
        },
        {
          icon: React.createElement(Zap, { className: "h-4 w-4" }),
          label: "Medium",
        },
      ] as Stat[],
      description:
        "AIthlete is an AI fitness trainer app.",
      detailDescription:
        "AIthlete is a fitness app that uses AI to create personalized workout plans, track progress, helping users achieve their fitness goals effectively. It offers tailored exercises, real-time feedback, and adaptive routines, making fitness accessible and efficient for everyone.",   
      },

    {
      slug: "eveez",
      title: "Eveez",
      category: "Web",
      ProjectPreviewImage: ["/eveez-1.png"],
      ProjectDetailsImages: ["/eveez-1.png", "/eveez-2.png"],
      status : false,
      LiveLink : "https://eveez-plum.vercel.app/",
      GithubLink : "https://github.com/Hammas444/Eveez",
      skills : ["HTML", "CSS", "JavaScript", "TypeScript", "Next.js", "Tailwind CSS"],


      stats: [
        {
          icon: React.createElement(Clock, { className: "h-4 w-4" }),
          label: "~2 Days",
        },
        {
          icon: React.createElement(Mountain, { className: "h-4 w-4" }),
          label: "Automobile",
        },
        {
          icon: React.createElement(Zap, { className: "h-4 w-4" }),
          label: "Easy",
        },
      ] as Stat[],
      description:
        "Eveez is an EV cars showcase platform.",
      detailDescription:
        "Eveez is a modern EV cars showcase website that highlights the latest electric vehicles and provides an immersive experience for users to explore the world of electric mobility.",
      },


{
      slug: "prism",
      title: "Prism",
      category: "Web",
      ProjectPreviewImage: ["/prism1.png"],
      ProjectDetailsImages: ["/prism1.png"],
      status : false,
      LiveLink : "https://prism-kappa-ten.vercel.app/",
      GithubLink : "https://github.com/Hammas444/Prism",
      skills : ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],


      stats: [
        {
          icon: React.createElement(Clock, { className: "h-4 w-4" }),
          label: "~3 Months",
        },
        {
          icon: React.createElement(Mountain, { className: "h-4 w-4" }),
          label: "Photography",
        },
        {
          icon: React.createElement(Zap, { className: "h-4 w-4" }),
          label: "Easy",
        },
      ] as Stat[],
      description:
        "Prism is a photography portfolio website.",
      detailDescription:
        "Prism is a modern photography portfolio website that showcases stunning images and provides an immersive experience for users to explore the world of visual storytelling.",
      },


{
      slug: "ku-grads",
      title: "KU Grads",
      category: "Web",
      ProjectPreviewImage: ["/KU-1.png"],
      ProjectDetailsImages: ["/KU-1.png", "/KU-2.png"],
      status : false,
      LiveLink : "https://uok-cgpa-calculator.vercel.app/",
      GithubLink : "https://github.com/Hammas444/UOK-CGPA-CALCULATOR",
      skills : ["HTML", "CSS", "JavaScript", "Next.js", "Tailwind CSS"],


      stats: [
        {
          icon: React.createElement(Clock, { className: "h-4 w-4" }),
          label: "~5 Days",
        },
        {
          icon: React.createElement(Mountain, { className: "h-4 w-4" }),
          label: "Academic",
        },
        {
          icon: React.createElement(Zap, { className: "h-4 w-4" }),
          label: "Easy",
        },
      ] as Stat[],
      description:
        "KU Grads is a gpa and cgpa calculator.",
      detailDescription:
        "KU Grads is a simple yet effective GPA and CGPA calculator designed for students to easily track their academic performance.",
      },

    
  ];
