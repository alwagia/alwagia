export interface Game {
  id: number;
  title: string;
  venue: string;
  sport: string;
  host: {
    name: string;
    avatar: string;
  };
}
