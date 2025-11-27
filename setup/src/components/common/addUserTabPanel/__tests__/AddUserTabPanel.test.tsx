import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import AddUserTabPanel from '../AddUserTabPanel';
import { AddUserTabPanelProps } from '@/types/common.types';

describe('AddUserTabPanel', () => {
    const props:AddUserTabPanelProps={
        payinformationArray: [],
        setPayinformationArray: jest.fn(),
        setTabStatus: jest.fn(),
    }
    it('renders without errors', () => {
        render(<AddUserTabPanel {...props}/>);
    });

    it("renders tabs correctly", () => {
        render(<AddUserTabPanel {...props}/>);

        const tabs = screen.getAllByRole('tab');
        expect(tabs).toHaveLength(2);
    });

    it('should change tab on click', async () => {
        render(<AddUserTabPanel {...props}/>);
        const tab1 = screen.getByText('License Information');
        const tab2 = screen.getByText('Pay Information');

        expect(tab1.getAttribute('aria-selected')).toBe('true');
        expect(tab2.getAttribute('aria-selected')).toBe('false');

        fireEvent.click(tab2);
        await waitFor(() => {
            expect(tab1.getAttribute('aria-selected')).toBe('false');
            expect(tab2.getAttribute('aria-selected')).toBe('true');
        });
    });
})