import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Game } from '@/types/game';

interface HostGameFormProps {
  onGameCreated: (newGame: Game) => void;
}

const HostGameForm: React.FC<HostGameFormProps> = ({ onGameCreated }) => {
  const [title, setTitle] = useState('');
  const [sport, setSport] = useState('');
  const [venue, setVenue] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newGame = {
      title,
      sport,
      venue,
      description,
      host: {
        name: 'Current User', // Replace with actual user data
        avatar: 'https://github.com/shadcn.png',
      },
    };

    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
    const response = await fetch(`${apiUrl}/api/games`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newGame),
    });

    if (response.ok) {
      const createdGame = await response.json();
      onGameCreated(createdGame);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Host a Game</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Host a New Game</DialogTitle>
            <DialogDescription>
              Fill in the details below to create a new social game.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-4">
              <Label htmlFor="title" className="md:text-right">
                Title
              </Label>
              <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Friendly Futsal Match" className="md:col-span-3" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-4">
              <Label htmlFor="sport" className="md:text-right">
                Sport
              </Label>
              <Select onValueChange={setSport}>
                <SelectTrigger className="md:col-span-3">
                  <SelectValue placeholder="Select a sport" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="futsal">Futsal</SelectItem>
                  <SelectItem value="badminton">Badminton</SelectItem>
                  <SelectItem value="basketball">Basketball</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-4">
              <Label htmlFor="venue" className="md:text-right">
                Venue
              </Label>
              <Input id="venue" value={venue} onChange={(e) => setVenue(e.target.value)} placeholder="e.g., KSL Futsal" className="md:col-span-3" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="md:text-right">
                Description
              </Label>
              <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Any other details..." className="md:col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Create Game</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default HostGameForm;
