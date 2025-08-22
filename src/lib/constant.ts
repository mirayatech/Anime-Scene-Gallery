import { AnimeTitle } from "./types";

export const ANIMATION_CONFIG = {
  initial: {
    scaleY: 1.15,
  },
  hover: {
    scaleY: 1.3,
  },
  transition: {
    type: "spring",
    stiffness: 300,
    damping: 10,
    mass: 0.8,
  },
} as const;

// Updated Anime titles with quotes and GIFs
export const ANIME_TITLES: AnimeTitle[] = [
  { 
    id: "demonSlayer", 
    displayName: "Demon Slayer", 
    quote: "Keep moving forward, no matter the pain.", 
    gif: "/gifs/demonSlayer.gif",
    character: "Tanjiro Kamado"
  },
  { 
    id: "silentVoice", 
    displayName: "A Silent Voice", 
    quote: "Even silence can be loud.", 
    gif: "/gifs/silentVoice.gif",
    character: "Shouko Nishimiya"
  },
  {
    id: "yourName",
    displayName: "Your Name",
    quote: "I wish I could see you again.",
    gif: "/gifs/yourName.gif",
    character: "Taki Tachibana"
  },
  { 
    id: "attackOnTitan", 
    displayName: "Attack on Titan", 
    quote: "If you win, you live. If you lose, you die. If you don’t fight, you can’t win!", 
    gif: "/gifs/attackOnTitan.gif",
    character: "Eren Yeager"
  },
  { 
    id: "spiritedAway", 
    displayName: "Spirited Away", 
    quote: "Once you do something, you never forget. Even if you can’t remember.", 
    gif: "/gifs/spiritedAway.gif",
    character: "Chihiro Ogino"
  },
  { 
    id: "bunnyGirl", 
    displayName: "Rascal Does Not Dream", 
    quote: "We can’t change the past, but we can shape the future.", 
    gif: "/gifs/bunnyGirl.gif",
    character: "Mai Sakurajima"
  },
];
