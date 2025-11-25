import React from 'react';
import VenueSearch from '@/components/VenueSearch';
import VenueCard from '@/components/VenueCard';

const venues = [
  { name: 'KSL Futsal', location: 'Kuala Lumpur', sport: 'Futsal' },
  { name: 'Sports Arena', location: 'Petaling Jaya', sport: 'Badminton' },
  { name: 'The Challenger', location: 'Subang Jaya', sport: 'Basketball' },
];

const VenuesPage: React.FC = () => {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-4">Venues</h1>
      <VenueSearch />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        {venues.map((venue, index) => (
          <VenueCard key={index} {...venue} />
        ))}
      </div>
    </div>
  );
};

export default VenuesPage;
