export type MousePosition = {
  x: number;
  y: number;
};

export type AnimeId =
  | "demonSlayer"
  | "silentVoice"
  | "dandadan"
  | "spiritedAway"
  | "bunnyGirl";

export type AnimeTitle = {
  id: AnimeId;
  displayName: string;
};