import React from 'react';
import VenueSearch from '@/components/VenueSearch';
import VenueCard from '@/components/VenueCard';

const venues = [
  { name: 'KSL Futsal', location: 'Kuala Lumpur', sport: 'Futsal' },
  { name: 'Sports Arena', location: 'Petaling Jaya', sport: 'Badminton' },
  { name: 'The Challenger', location: 'Subang Jaya', sport: 'Basketball' },
];

import React, { useEffect, useState } from 'react';
import VenueSearch from '@/components/VenueSearch';
import VenueCard from '@/components/VenueCard';

interface Venue {
  id: number;
  name: string;
  location: string;
  sports: string[];
  amenities: string[];
}

const VenuesPage: React.FC = () => {
  const [venues, setVenues] = useState<Venue[]>([]);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
    fetch(`${apiUrl}/api/venues`)
      .then(res => res.json())
      .then(data => setVenues(data));
  }, []);

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-4">Venues</h1>
      <VenueSearch />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        {venues.map((venue) => (
          <VenueCard key={venue.id} name={venue.name} location={venue.location} sport={venue.sports.join(', ')} />
        ))}
      </div>
    </div>
  );
};

export default VenuesPage;
