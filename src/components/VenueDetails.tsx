import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';

interface VenueDetailsProps {
  venue: {
    name: string;
    location: string;
    sports: string[];
    amenities: string[];
  };
}

const VenueDetails: React.FC<VenueDetailsProps> = ({ venue }) => {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  return (
    <div>
      <h1 className="text-4xl font-bold">{venue.name}</h1>
      <p className="text-lg text-muted-foreground">{venue.location}</p>
      <div className="flex space-x-2 mt-4">
        {venue.sports.map((sport) => (
          <Badge key={sport}>{sport}</Badge>
        ))}
      </div>
      <div className="mt-8">
        <h2 className="text-2xl font-bold">Amenities</h2>
        <ul className="list-disc list-inside">
          {venue.amenities.map((amenity) => (
            <li key={amenity}>{amenity}</li>
          ))}
        </ul>
      </div>
      <div className="mt-8">
        <h2 className="text-2xl font-bold">Book a Slot</h2>
        <div className="flex flex-col md:flex-row md:space-x-4">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border"
          />
          <div className="flex flex-col space-y-2 mt-4 md:mt-0">
            <Button>10:00 AM</Button>
            <Button>11:00 AM</Button>
            <Button>12:00 PM</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VenueDetails;
