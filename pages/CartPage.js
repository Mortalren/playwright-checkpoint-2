export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartLink = page.getByRole("link", { name: "Cart", exact: true })
    this.clearCartButton = page.getByRole("button", {name:"Clear cart" })
    this.continueShoppingLink = page.getByRole("link", {name: "Continue shopping" })
  }

  getProductRow(name) {
    return this.page.getByRole("link").filter({ hasText: name })
  }
  async addProduct(name) {
    // BEGIN
    await this.page.getByRole('link', { name }).getByRole('button', { name: 'Add to cart' }).click();
    // END
  }

  async open() {
    // BEGIN
    await this.cartLink.click()
    // END
  }

  async removeProduct(name) {
    // BEGIN
    const ProductRow = this.getProductRow(name)
    await ProductRow.getByRole('button', {name: "Delete" }).click()
    // END
  }

  async clear() {
    // BEGIN
    await this.clearCartButton.click()
    // END
  }
}

