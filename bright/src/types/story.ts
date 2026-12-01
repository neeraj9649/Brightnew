export interface TravellerStoryCard {
  id: string;
  title: string;
  location: string;
  thumbnail: string;
}

export interface TravellerStory extends TravellerStoryCard {
  description: string;
  videos: string[];
}
