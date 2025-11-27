import React, { useEffect, useState } from 'react';
import GameCard from '@/components/GameCard';
import HostGameForm from '@/components/HostGameForm';
import { Game } from '@/types/game';

const SocialGamesPage: React.FC = () => {
  const [games, setGames] = useState<Game[]>([]);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
    fetch(`${apiUrl}/api/games`)
      .then(res => res.json())
      .then(data => setGames(data));
  }, []);

  const handleGameCreated = (newGame: Game) => {
    setGames([...games, newGame]);
  };

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Social Games</h1>
        <HostGameForm onGameCreated={handleGameCreated} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
};

export default SocialGamesPage;
