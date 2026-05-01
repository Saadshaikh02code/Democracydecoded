import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';

const initialItems = [
  { id: 1, text: "Check Voter Registration Status", desc: "Ensure you are registered at your current address.", completed: false },
  { id: 2, text: "Find My Polling Place", desc: "Locate where you need to go on Election Day.", completed: false },
  { id: 3, text: "Research Local Candidates", desc: "Look up who is on the ballot in your district.", completed: false },
  { id: 4, text: "Check ID Requirements", desc: "Verify what identification is needed in your state.", completed: false },
  { id: 5, text: "Make a Voting Plan", desc: "Decide what time and how you will get to the polls.", completed: false }
];

const Checklist = () => {
  const [items, setItems] = useState(initialItems);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const completedCount = items.filter(item => item.completed).length;
    setProgress((completedCount / items.length) * 100);
  }, [items]);

  const toggleItem = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  return (
    <div className="checklist-container glass-panel">
      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
      </div>
      
      <div style={{ marginBottom: '2rem', textAlign: 'right', color: 'var(--text-secondary)' }}>
        {Math.round(progress)}% Ready
      </div>

      <div className="checklist-items">
        {items.map(item => (
          <div 
            key={item.id} 
            className={`checklist-item ${item.completed ? 'completed' : ''}`}
            onClick={() => toggleItem(item.id)}
          >
            <div className="checkbox">
              <Check className="check-icon" />
            </div>
            <div className="checklist-content">
              <h4>{item.text}</h4>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {progress === 100 && (
        <div className="celebration">
          <h3>🎉 You are ready to vote! 🎉</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
            Thanks for participating in our democracy.
          </p>
        </div>
      )}
    </div>
  );
};

export default Checklist;
