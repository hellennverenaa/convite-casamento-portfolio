import { test, expect } from '@playwright/test';

test.describe('Samilly & Hallerrandro Wedding App Automated Tests', () => {

  test('Envelope Cover Screen opens on click', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.waitForLoadState('networkidle');

    // 1. Verify "Clique para abrir" button is visible
    const openBtn = page.getByRole('button', { name: /clique para abrir/i });
    await expect(openBtn).toBeVisible();

    // 2. Click button to open envelope
    await openBtn.click();

    // 3. Wait for GSAP animation to reveal main content
    await page.waitForTimeout(2000);

    // 4. Verify Headline "Samilly & Hallerrandro" H1 is visible
    const headline = page.getByRole('heading', { level: 1 });
    await expect(headline).toBeVisible();
    await expect(headline.getByRole('img', { name: 'Samilly & Hallerrandro' })).toBeVisible();
  });

  test('Mobile Viewport (390px) Mandatory 0px Horizontal Overflow Gate', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('http://localhost:5173');
    await page.waitForLoadState('networkidle');

    // Open envelope
    const openBtn = page.getByRole('button', { name: /clique para abrir/i });
    await openBtn.click();
    await page.waitForTimeout(2000);

    // Measure horizontal overflow
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth - document.documentElement.clientWidth;
    });

    expect(overflow).toBe(0);
  });

  test('Desktop Viewport (1024px) Mandatory 0px Horizontal Overflow Gate', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto('http://localhost:5173');
    await page.waitForLoadState('networkidle');

    // Open envelope
    const openBtn = page.getByRole('button', { name: /clique para abrir/i });
    await openBtn.click();
    await page.waitForTimeout(2000);

    // Measure horizontal overflow
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth - document.documentElement.clientWidth;
    });

    expect(overflow).toBe(0);
  });

  test('PIX modal hides payment details before public sharing', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.waitForLoadState('networkidle');

    // Open envelope
    await page.getByRole('button', { name: /clique para abrir/i }).click();
    await page.waitForTimeout(2000);

    // Scroll to Presentes section
    const giftBtn = page.locator('button:has-text("Presentear com PIX")').first();
    await giftBtn.scrollIntoViewIfNeeded();
    await giftBtn.click();

    // Verify payment details are hidden
    const modalHeader = page.getByText('Contribuição via PIX', { exact: true });
    await expect(modalHeader).toBeVisible();
    await expect(page.getByText('Dados de pagamento removidos para divulgação pública.')).toBeVisible();

    // Copy is unavailable after removing the sensitive key
    const copyBtn = page.getByRole('button', { name: /chave pix indisponível para divulgação/i });
    await expect(copyBtn).toBeDisabled();
  });

  test('RSVP Form submits and presents success confirmation modal', async ({ page }) => {
    let externalSubmissionAttempted = false;
    page.on('request', request => {
      if (request.url().startsWith('https://docs.google.com/')) {
        externalSubmissionAttempted = true;
      }
    });

    await page.goto('http://localhost:5173');
    await page.waitForLoadState('networkidle');

    // Open envelope
    await page.getByRole('button', { name: /clique para abrir/i }).click();
    await page.waitForTimeout(2000);

    // Scroll to RSVP section
    await page.locator('#rsvp').scrollIntoViewIfNeeded();

    // Fill form
    await page.fill('#fullName', 'Convidado de Teste');
    await page.fill('#phone', '00000000000');
    await page.getByText('Sim, estarei presente!').click();
    await page.fill('#message', 'Desejo toda a felicidade aos noivos!');

    // Submit
    await page.getByRole('button', { name: /enviar confirmação/i }).click();

    // Verify confirmation modal
    await expect(page.getByRole('heading', { name: 'Presença Confirmada!' })).toBeVisible();
    expect(externalSubmissionAttempted).toBe(false);
  });

});
