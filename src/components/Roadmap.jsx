import React, { useEffect, useRef } from 'react';
import { CheckSquare, Users, PenTool, CheckCircle, Award } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: "Voter Registration",
    description: "The first step to making your voice heard. You must register to vote in your state before the deadline.",
    icon: <CheckSquare size={20} />
  },
  {
    id: 2,
    title: "Learn the Candidates",
    description: "Research platforms, watch debates, and understand where candidates stand on issues that matter to you.",
    icon: <Users size={20} />
  },
  {
    id: 3,
    title: "The Primaries",
    description: "Political parties select their official candidates for the general election. Your local vote shapes the national stage.",
    icon: <PenTool size={20} />
  },
  {
    id: 4,
    title: "Election Day",
    description: "Head to the polls or mail in your ballot! This is when the final decision is made.",
    icon: <CheckCircle size={20} />
  },
  {
    id: 5,
    title: "The Electoral College",
    description: "For the presidency, state electors cast the final votes based on the popular vote in their state.",
    icon: <Award size={20} />
  }
];

const Roadmap = () => {
  const roadmapRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
        }
      });
    }, { threshold: 0.1 });

    const items = document.querySelectorAll('.roadmap-item');
    items.forEach((item) => {
      item.style.animationPlayState = 'paused';
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="roadmap-container" ref={roadmapRef}>
      {steps.map((step) => (
        <div key={step.id} className="roadmap-item glass-panel">
          <div className="roadmap-icon">
            {step.icon}
          </div>
          <div className="roadmap-content">
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Roadmap;
