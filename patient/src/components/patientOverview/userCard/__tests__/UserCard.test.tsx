import React from 'react';
import { render  } from '@testing-library/react';
import UserCard from '../UserCard';

describe('testing', () => {
  it('renders without errors', () => {
    render(<UserCard />);
  });

});