export type Member = {
  id: string;
  name: string;
  nameEn: string;
  title: string;
  org: string;
  city: string;
  industries: string[];
  bio: string;
  offers: string[];
  seeks: string[];
  image: string;
};

export type Tab = "discover" | "circle" | "profile";

export type SwipeAction = "connect" | "pass";
