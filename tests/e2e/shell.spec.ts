
import { expect, test } from '@playwright/test';

/* =========================================
   RESPONSIVE PORTFOLIO SHELL
   ========================================= */

test(
  'responsive shell loads without errors, overflow, broken anchors, or missing assets',
  async ({ page }) => {
    const errors: string[] = [];

    page.on('pageerror', (error) => {
      errors.push(error.message);
    });

    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });

    /*
     * Test the complete static layout separately
     * from the construction animation.
     */

    await page.emulateMedia({
      reducedMotion: 'reduce',
    });

    await page.goto('/');

    /* Website identity */

    await expect(page).toHaveTitle(
      /S4HiL.*Sahil Mukesh Shah/,
    );

    await expect(
      page.getByRole('heading', {
        level: 1,
      }),
    ).toBeVisible();

    /* Main content accessibility */

    await expect(
      page.getByRole('main'),
    ).toBeVisible();

    /* Validate actual project cards */

    const projects = page.locator('#work');

    await expect(projects).toBeVisible();

    const cards = projects.getByRole('article');

    await expect(cards).toHaveCount(4);

    await expect(
      projects.getByRole('heading', {
        name: 'Gym Automation System',
        exact: true,
      }),
    ).toBeVisible();

    await expect(
      projects.getByRole('heading', {
        name: 'SpendSync',
        exact: true,
      }),
    ).toBeVisible();

    await expect(
      projects.getByRole('heading', {
        name: 'ARIS AI',
        exact: true,
      }),
    ).toBeVisible();

    await expect(
      projects.getByRole('heading', { name: 'SET DRIP', exact: true }),
    ).toBeVisible();

    /* Validate all four cinematic project visuals */

    await expect(
      page.locator('#engineering .motion-panel')
    ).toHaveCount(4);

    const setdripVisual = page.locator(
      '.motion-panel--set-drip img'
    );

    await setdripVisual.scrollIntoViewIfNeeded();

    await expect.poll(() =>
      setdripVisual.evaluate(
        (img: HTMLImageElement) =>
          img.complete && img.naturalWidth > 0
      )
    ).toBe(true);

    /* Validate all internal navigation anchors */

    const invalidAnchors = await page
      .locator('a[href^="#"]')
      .evaluateAll((anchors) =>
        anchors
          .map(
            (anchor) =>
              anchor.getAttribute('href') ?? '',
          )
          .filter(
            (href) =>
              href.length < 2 ||
              !document.getElementById(
                href.slice(1),
              ),
          ),
      );

    expect(invalidAnchors).toEqual([]);

    /* Check horizontal overflow */

    const hasOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        window.innerWidth,
    );

    expect(hasOverflow).toBe(false);

    /* Validate hero portrait */

    const portrait = page.locator('.hero__portrait img');
    await expect(portrait).toHaveCount(1);

    await expect(portrait).toBeVisible();

    await expect
      .poll(async () =>
        portrait.evaluate(
          (image: HTMLImageElement) =>
            image.complete &&
            image.naturalWidth > 0,
        ),
      )
      .toBe(true);

    /* Validate all project cover images */

    for (const card of await cards.all()) {
      const cover = card.locator('img').first();

      await expect(cover).toBeAttached();

      await cover.scrollIntoViewIfNeeded();

      await expect
        .poll(async () =>
          cover.evaluate(
            (image: HTMLImageElement) =>
              image.complete &&
              image.naturalWidth > 0,
          ),
        )
        .toBe(true);
    }

    /* Validate résumé download */

    const resume = page
      .getByRole('link', {
        name: /résumé/i,
      })
      .first();

    const href = await resume.getAttribute('href');

    expect(href).toBeTruthy();

    const response = await page.request.get(
      href!,
    );

    expect(response.ok()).toBe(true);

    expect(
      response.headers()['content-type'],
    ).toContain('application/pdf');

    /* No browser runtime errors */

    expect(errors).toEqual([]);
  },
);

/* =========================================
   KEYBOARD NAVIGATION
   ========================================= */

test(
  'navigation works with keyboard and returns focus when dismissed',
  async ({ page }) => {
    await page.emulateMedia({
      reducedMotion: 'no-preference',
    });

    await page.goto('/');

    /*
     * On desktop and tablet, wait for the
     * automatic construction to begin.
     */

    const viewport = page.viewportSize();

    if (viewport && viewport.width > 700) {
      await expect(
        page.getByRole('button', {
          name: 'Skip',
          exact: true,
        }),
      ).toBeVisible();
    }

    /* Keyboard users must bypass the intro */

    await page.keyboard.press('Tab');

    await expect(
      page.getByRole('link', {
        name: 'Skip to content',
      }),
    ).toBeFocused();

    await page.keyboard.press('Enter');

    await expect(
      page.getByRole('main'),
    ).toBeFocused();

    await expect(
      page.locator('.build-overlay'),
    ).toHaveAttribute(
      'data-active',
      'false',
    );

    await expect(
      page.locator('#main'),
    ).not.toHaveAttribute(
      'inert',
      /.*/,
    );

    /* Responsive navigation */

    const toggle = page.getByRole('button', {
      name: /^(Open|Close) navigation$/,
    });

    if (await toggle.isVisible()) {
      await toggle.click();

      await expect(toggle).toHaveAttribute(
        'aria-expanded',
        'true',
      );

      await page.keyboard.press('Escape');

      await expect(toggle).toHaveAttribute(
        'aria-expanded',
        'false',
      );

      await expect(toggle).toBeFocused();

      await toggle.click();
    }

    /* Navigate to projects */

    await page
      .getByRole('navigation', {
        name: 'Primary',
      })
      .getByRole('link', {
        name: /work/i,
      })
      .click();

    await expect(page).toHaveURL(/#work$/);

    if (await toggle.isVisible()) {
      await expect(toggle).toHaveAttribute(
        'aria-expanded',
        'false',
      );
    }
  },
);

/* =========================================
   REDUCED MOTION ACCESSIBILITY
   ========================================= */

test(
  'reduced motion keeps content available without an intro gate',
  async ({ page }) => {
    await page.emulateMedia({
      reducedMotion: 'reduce',
    });

    await page.goto('/');

    await expect(
      page.getByRole('heading', {
        level: 1,
      }),
    ).toBeVisible();

    await expect(
      page.getByRole('dialog'),
    ).toHaveCount(0);

    await expect(
      page.locator('.build-overlay'),
    ).toHaveAttribute(
      'data-active',
      'false',
    );

    await expect(
      page.getByRole('button', {
        name: /Replay Build/i,
      }),
    ).toHaveCount(0);

    expect(
      await page.evaluate(
        () =>
          getComputedStyle(
            document.documentElement,
          ).scrollBehavior,
      ),
    ).toBe('auto');
  },
);

/* =========================================
   CURSOR CONSTRUCTION REGRESSION TEST
   ========================================= */

test(
  'construction can be replayed, paused, resumed and skipped safely',
  async ({ page }) => {
    await page.emulateMedia({
      reducedMotion: 'no-preference',
    });

    /*
     * Section anchor intentionally prevents
     * automatic construction on initial load.
     */

    await page.goto('/#work');

    const overlay = page.locator(
      '.build-overlay',
    );

    await expect(overlay).toHaveAttribute(
      'data-active',
      'false',
    );

    /* Start construction manually */

    await page
      .getByRole('button', {
        name: /Replay Build/i,
      })
      .click();

    await expect(overlay).toHaveAttribute(
      'data-active',
      'true',
    );

    /* Verify six cursor elements */

    await expect(
      page.locator('.build-cursor'),
    ).toHaveCount(6);

    await expect(
      page.locator('.build-selection'),
    ).toHaveCount(6);

    /* Pause */

    await page
      .getByRole('button', {
        name: 'Pause build',
      })
      .click();

    await expect(
      page.getByText('BUILD PAUSED', {
        exact: true,
      }),
    ).toBeVisible();

    /* Resume */

    await page
      .getByRole('button', {
        name: 'Resume build',
      })
      .click();

    await expect(
      page.getByRole('button', {
        name: 'Pause build',
      }),
    ).toBeVisible();

    /* Skip construction */

    await page
      .getByRole('button', {
        name: 'Skip',
        exact: true,
      })
      .click();

    await expect(overlay).toHaveAttribute(
      'data-active',
      'false',
    );

    /* Verify the page is fully restored */

    await expect(
      page.locator('.s4hil-build-target'),
    ).toHaveCount(0);

    await expect(
      page.locator('html'),
    ).not.toHaveClass(/s4hil-building/);

    await expect(
      page.locator('#main'),
    ).not.toHaveAttribute(
      'inert',
      /.*/,
    );

    await expect(
      page.getByRole('main'),
    ).toBeVisible();

    /* Recruiter assistant must be restored */

    await expect(
      page.getByRole('button', {
        name: 'Ask S4HiL',
        exact: true,
      }),
    ).toBeVisible();

    await expect(
      page.getByRole('button', {
        name: /Replay Build/i,
      }),
    ).toBeVisible();
  },
);

test('SET DRIP case study and recruiter assistant are connected', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#work');
  const card = page.locator('#work article').filter({ has: page.getByRole('heading', { name: 'SET DRIP', exact: true }) });
  await expect(card).toHaveCount(1);
  await card.getByRole('link', { name: 'Explore project', exact: true }).click();
  await expect(page).toHaveURL(/\?project=set-drip$/);
  await expect(page.getByRole('heading', { level: 1, name: 'SET DRIP' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Visit live store' })).toHaveAttribute('href', 'https://setdrip.shop/');
  for (const image of await page.locator('.case-study img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
  await page.getByRole('link', { name: 'Back to portfolio' }).click();
  await page.getByRole('button', { name: 'Ask S4HiL', exact: true }).click();
  await page.getByRole('textbox', { name: 'Ask a portfolio question' }).fill('What is SET DRIP?');
  await page.getByRole('button', { name: 'Send question' }).click();
  await expect(page.getByRole('log', { name: 'Chat messages' }).getByRole('link', { name: 'Explore SET DRIP', exact: true })).toHaveAttribute('href', /\?project=set-drip$/);
});
