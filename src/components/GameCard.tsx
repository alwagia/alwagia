import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Game } from '@/types/game';

interface GameCardProps {
  game: Game;
}

const GameCard: React.FC<GameCardProps> = ({ game }) => {
  const [joined, setJoined] = useState(false);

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
        <Button onClick={() => setJoined(true)} disabled={joined}>
          {joined ? 'Joined' : 'Join Game'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default GameCard;
