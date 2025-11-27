import React from 'react';
import { render  } from '@testing-library/react';
import RelationshipCard from '../RelationshipCard';

describe('testing', () => {
  it('renders without errors', () => {
    render(<RelationshipCard />);
  });

});