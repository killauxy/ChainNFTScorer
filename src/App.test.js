// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ChainNFTScorer title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ChainNFTScorer/i);
    expect(titleElement).toBeInTheDocument();
});
