"use client"

import { useState, useRef, useEffect } from 'react';
import './styles.css'
import { AnimatePresence, useAnimationControls } from "framer-motion";
import { Card } from './Card';


const initialCards = [
  {
    id: 1,
    title: "Hey There",
    description: "Hey everyone! Just wanted to share that our team completed the project ahead of schedule. Really proud of what we accomplished together!"
  },
  {
    id: 2,
    title: "Major Question",
    description: "Has anyone else been experiencing issues with the latest update? My dashboard keeps freezing whenever I try to generate a new report."
  },
  {
    id: 3,
    title: "Big Thanks",
    description: "Thanks for all the birthday wishes yesterday! You guys made my day special even though we're all working remotely. 🎂"
  },
  {
    id: 4,
    title: "Reminder",
    description: "Just a reminder that we have the quarterly review meeting tomorrow at 2PM. Please prepare your department updates ahead of time."
  },
  {
    id: 5,
    title: "Share Productivity Techniques",
    description: "I found this amazing article about productivity techniques that helped me a lot. Thought I'd share it with you all: https://productivitytips.com/focus-methods"
  }
]
export function SlidingCards() {

  const [cards, setCards] = useState(initialCards);
  const isInitialRender = useRef(true);
  const committing = useRef(false)


  function handleCardMove() {
    setCards((prevCards) => {
      const currentCard = prevCards[0];
      return [...prevCards.slice(1), currentCard];
    })
  }

  function addCard() {
    setCards((prevCards) => {
      const newCard = {
        id: prevCards.length + 1,
        title: "New Card",
        description: "This is a new card"
      }
      return [newCard, ...prevCards];
    })
  }

  useEffect(() => {
    isInitialRender.current = false;
  }, []);

  return (
    <div className='wrapper'>
      <header>
        <h1 className='heading'>Digital Textbook</h1>
        <p className='sub-heading'>Send me a postcard</p>
      </header>


      <div className="cards">
        <AnimatePresence >
          {cards.slice(0, 3).map((card, idx) => {
            const index = idx + 1;

            return (
              <Card key={card.id} {...card} cards={cards} committing={committing} index={index} isInitialRender={isInitialRender} handleCardMove={handleCardMove} />
            )
          })}
        </AnimatePresence>
      </div>

      <button onClick={addCard}>Send Postcard</button>
    </div>
  )
}