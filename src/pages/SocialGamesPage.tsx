import React from 'react';
import GameCard from '@/components/GameCard';
import HostGameForm from '@/components/HostGameForm';

const games = [
  {
    title: 'Friendly Futsal Match',
    venue: 'KSL Futsal',
    sport: 'Futsal',
    host: {
      name: 'John Doe',
      avatar: 'https://github.com/shadcn.png',
    },
  },
  {
    title: 'Badminton Doubles',
    venue: 'Sports Arena',
    sport: 'Badminton',
    host: {
      name: 'Jane Smith',
      avatar: 'https://github.com/shadcn.png',
    },
  },
];

const SocialGamesPage: React.FC = () => {
  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Social Games</h1>
        <HostGameForm />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {games.map((game, index) => (
          <GameCard key={index} game={game} />
        ))}
      </div>
    </div>
  );
};

export default SocialGamesPage;
