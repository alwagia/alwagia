import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface VenueCardProps {
  name: string;
  location: string;
  sport: string;
}

const VenueCard: React.FC<VenueCardProps> = ({ name, location, sport }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <CardDescription>{location}</CardDescription>
      </CardHeader>
      <CardContent>
        <p>{sport}</p>
      </CardContent>
      <CardFooter>
        <Button>Book Now</Button>
      </CardFooter>
    </Card>
  );
};

export default VenueCard;
