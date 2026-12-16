import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('Задание 1', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick')
  await page.getByRole('link', {name: "Cart", exact: true}).click();
  await expect(model.getProductRow('Red Lipstick')).toBeVisible();
  // END
});

test('Задание 2', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.open();
  await expect(page).toHaveURL(/\/cart$/)
  await expect(model.continueShoppingLink).toBeVisible()
  // END
});

test('Задание 3', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await model.addProduct('Apple');

  await model.open()

  await expect(model.getProductRow("Red Lipstick")).toBeVisible()
  await expect(model.getProductRow("Apple")).toBeVisible()

  await model.removeProduct('Red Lipstick');
  await expect(model.getProductRow("Red Lipstick")).toBeHidden()
  await expect(model.getProductRow("Apple")).toBeVisible()
  
  // END
});

test('Задание 4', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await model.addProduct('Apple');

  await model.open()
  
  await expect(model.getProductRow("Red Lipstick")).toBeVisible()
  await expect(model.getProductRow("Apple")).toBeVisible()
  
  await model.clear();
  await expect(model.getProductRow("Red Lipstick")).toBeHidden()
  await expect(model.getProductRow("Apple")).toBeHidden()
  
  // END
});

