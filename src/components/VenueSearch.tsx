import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const VenueSearch: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-2">
      <Input type="text" placeholder="Search for venues..." className="w-full" />
      <Select>
        <SelectTrigger className="w-full md:w-[180px]">
          <SelectValue placeholder="Sport" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="futsal">Futsal</SelectItem>
          <SelectItem value="badminton">Badminton</SelectItem>
          <SelectItem value="basketball">Basketball</SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger className="w-full md:w-[180px]">
          <SelectValue placeholder="Location" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="kl">Kuala Lumpur</SelectItem>
          <SelectItem value="pj">Petaling Jaya</SelectItem>
          <SelectItem value="subang">Subang Jaya</SelectItem>
        </SelectContent>
      </Select>
      <Button className="w-full md:w-auto">Search</Button>
    </div>
  );
};

export default VenueSearch;
