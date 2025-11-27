import React from 'react';
import { render  } from '@testing-library/react';
import CartItemSlider from '../CartItemSlider';
import { cartItemSliderData } from '../../../../../mocks/cartItemSlider.mock';

describe('testing', () => {
  it('renders without errors', () => {
    render(<CartItemSlider data={cartItemSliderData} />);
  });

});