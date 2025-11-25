import React from 'react';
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

const HostGameForm: React.FC = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Host a Game</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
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
            <Input id="title" placeholder="e.g., Friendly Futsal Match" className="md:col-span-3" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-4">
            <Label htmlFor="sport" className="md:text-right">
              Sport
            </Label>
            <Select>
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
            <Input id="venue" placeholder="e.g., KSL Futsal" className="md:col-span-3" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="md:text-right">
              Description
            </Label>
            <Textarea id="description" placeholder="Any other details..." className="md:col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Create Game</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default HostGameForm;
