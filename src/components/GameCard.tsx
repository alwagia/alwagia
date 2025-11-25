import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface GameCardProps {
  game: {
    title: string;
    venue: string;
    sport: string;
    host: {
      name: string;
      avatar: string;
    };
  };
}

const GameCard: React.FC<GameCardProps> = ({ game }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{game.title}</CardTitle>
        <CardDescription>{game.venue} - {game.sport}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-2">
          <Avatar>
            <AvatarImage src={game.host.avatar} />
            <AvatarFallback>{game.host.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <p>Hosted by {game.host.name}</p>
        </div>
      </CardContent>
      <CardFooter>
        <Button>Join Game</Button>
      </CardFooter>
    </Card>
  );
};

export default GameCard;
