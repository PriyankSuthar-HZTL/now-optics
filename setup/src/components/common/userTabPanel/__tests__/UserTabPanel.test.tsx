import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import UserTabPanel from '../UserTabPanel';

describe('UserTabPanel', () => {
    it('renders without errors', () => {
        render(<UserTabPanel />);
    });

    it("renders tabs correctly", () => {
        render(<UserTabPanel/>);

        const tabs = screen.getAllByRole('tab');
        expect(tabs).toHaveLength(3);
    });

    it('should change tab on click', async () => {
        render(<UserTabPanel />);
        const tab1 = screen.getByRole('tab', { name: 'User Setup' });
        const tab2 = screen.getAllByText('User Type')[0];

        expect(tab1.getAttribute('aria-selected')).toBe('true');
        expect(tab2.getAttribute('aria-selected')).toBe('false');

        fireEvent.click(tab2);
        await waitFor(() => {
            expect(tab1.getAttribute('aria-selected')).toBe('false');
            expect(tab2.getAttribute('aria-selected')).toBe('true');
        });
    });
})