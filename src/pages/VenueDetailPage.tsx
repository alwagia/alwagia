import React from 'react';
import VenueDetails from '@/components/VenueDetails';

const venue = {
  name: 'KSL Futsal',
  location: 'Kuala Lumpur',
  sports: ['Futsal', 'Badminton'],
  amenities: ['Parking', 'Restrooms', 'Shower'],
};

const VenueDetailPage: React.FC = () => {
  return (
    <div className="container mx-auto py-8">
      <VenueDetails venue={venue} />
    </div>
  );
};

export default VenueDetailPage;
