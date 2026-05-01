import React, { useState } from 'react';
import { HelpCircle, AlertTriangle, ShieldAlert } from 'lucide-react';

const cardsData = [
  {
    id: 1,
    myth: "My single vote doesn't really matter.",
    fact: "Local elections are often decided by a handful of votes. Your vote has a direct impact on your community's daily life, schools, and infrastructure.",
    icon: <HelpCircle size={48} className="card-icon" />
  },
  {
    id: 2,
    myth: "I can only vote on Election Day.",
    fact: "Most states offer early voting or mail-in voting. You have multiple options to cast your ballot safely and conveniently before the official day.",
    icon: <AlertTriangle size={48} className="card-icon" />
  },
  {
    id: 3,
    myth: "Voter fraud is a widespread issue.",
    fact: "Extensive research shows that voter fraud is exceedingly rare. Strict security measures are in place to ensure the integrity of the voting process.",
    icon: <ShieldAlert size={48} className="card-icon" />
  }
];

const FlipCards = () => {
  const [flippedCards, setFlippedCards] = useState({});

  const toggleFlip = (id) => {
    setFlippedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="flip-cards-grid">
      {cardsData.map((card) => (
        <div 
          key={card.id} 
          className={`flip-card ${flippedCards[card.id] ? 'flipped' : ''}`}
          onClick={() => toggleFlip(card.id)}
        >
          <div className="flip-card-inner">
            <div className="flip-card-front">
              {card.icon}
              <h3>Myth: "{card.myth}"</h3>
              <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>Click to reveal fact</p>
            </div>
            <div className="flip-card-back">
              <h3>Fact</h3>
              <p>{card.fact}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FlipCards;
