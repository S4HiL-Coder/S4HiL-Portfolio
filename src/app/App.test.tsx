
import {
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import App from './App';

describe('portfolio foundation', () => {
  it('keeps recruiter contact and résumé immediately accessible', () => {
    render(<App />);

    expect(
      screen.getByRole('main'),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', {
        name: /skip to content/i,
      }),
    ).toHaveAttribute('href', '#main');

    expect(
      screen.getAllByRole('link', {
        name: /résumé/i,
      })[0],
    ).toHaveAttribute(
      'download',
      'Sahil_Mukesh_Shah_Resume.pdf',
    );

    expect(
      screen.getByRole('link', {
        name: 'shahsahil669@gmail.com',
      }),
    ).toHaveAttribute(
      'href',
      'mailto:shahsahil669@gmail.com',
    );

    expect(
      screen.queryByRole('dialog'),
    ).not.toBeInTheDocument();
  });

  it('presents exactly four projects with honest availability', () => {
    render(<App />);

    const projects = within(
      screen.getByRole('region', {
        name: /ideas taking/i,
      }),
    );

    expect(
      projects.getAllByRole('article'),
    ).toHaveLength(4);

    expect(
      projects.getByRole('heading', {
        name: 'Gym Automation System',
      }),
    ).toBeVisible();

    expect(
      projects.getByRole('heading', {
        name: 'SpendSync',
      }),
    ).toBeVisible();

    expect(
      projects.getByRole('heading', {
        name: 'ARIS AI',
      }),
    ).toBeVisible();

    expect(
      projects.getByRole('heading', { name: /^SET DRIP$/ }),
    ).toBeVisible();

    expect(projects.getByText('Storefront developed')).toBeVisible();

    expect(
      projects.getByText('Demo ready'),
    ).toBeVisible();

    expect(
      projects.getByText('In development'),
    ).toBeVisible();

    expect(
      projects.getByText('Coming soon'),
    ).toBeVisible();

    expect(
      projects.getAllByRole('link', {
        name: 'Explore project',
      }),
    ).toHaveLength(4);

    expect(
      projects.queryByRole('link', {
        name: /live demo/i,
      }),
    ).not.toBeInTheDocument();
  });

  it('closes mobile navigation on selection and Escape and restores focus', () => {
    render(<App />);

    const toggle = screen.getByRole('button', {
      name: /open navigation/i,
    });

    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute(
      'aria-expanded',
      'true',
    );

    const navigation = screen.getByRole(
      'navigation',
      { name: /primary/i },
    );

    fireEvent.click(
      within(navigation).getByRole('link', {
        name: /work/i,
      }),
    );

    expect(toggle).toHaveAttribute(
      'aria-expanded',
      'false',
    );

    fireEvent.click(toggle);

    fireEvent.keyDown(document, {
      key: 'Escape',
    });

    expect(toggle).toHaveAttribute(
      'aria-expanded',
      'false',
    );

    expect(toggle).toHaveFocus();
  });
});
