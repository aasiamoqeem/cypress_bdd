// cypress/src/pages/Products.ts
export class Products {
  productLink: string;
  searchBox: string;
  searchButton: string;
  searchHeading: string;
  totalProducts: string;
  product1: string;
  product2: string;
  addtoCart1: string;
  addtoCart2: string;
  continueShoppingButton: string;

  constructor() {
    this.productLink = 'a:contains("Products")';
    this.searchBox = 'input[name="search"]';
    this.searchButton = '#submit_search';
    this.searchHeading = 'h2:contains("Searched Products")';
    this.totalProducts = '.single-products';
    this.product1 = '.single-products:first';
    this.product2 = '.single-products:nth-child(2)';
    this.addtoCart1 = '.single-products:first .product-overlay a.add-to-cart';
    this.addtoCart2 = '.single-products:nth-child(2) .product-overlay a.add-to-cart';
    this.continueShoppingButton = 'button.btn.btn-success.close-modal.btn-block:contains("Continue Shopping")';
  }

  clickProductLink() {
    cy.allure().step('Click Products link', false);
    cy.get(this.productLink).click();
    cy.allure().step('Products link clicked', false);
  }

  searchProduct(product: string) {
    cy.allure().step(`Search for product: ${product}`, false);
    cy.get(this.searchBox).click().type(product);
    cy.get(this.searchButton).click();
    cy.allure().step(`Successfully searched Product - ${product}`, false);
  }

  hoverAndAddProduct1ToCart() {
    cy.allure().step('Hover over Product1 and click Add to Cart', false);
    cy.get(this.product1).trigger('mouseover');
    cy.get(this.addtoCart1).click();
    cy.allure().step('Product1 added to cart', false);
  }

  hoverAndAddProduct2ToCart() {
    cy.allure().step('Hover over Product2 and click Add to Cart', false);
    cy.get(this.product2).trigger('mouseover');
    cy.get(this.addtoCart2).click();
    cy.allure().step('Product2 added to cart', false);
  }

  clickContinueShopping() {
    cy.allure().step('Click Continue Shopping button', false);
    cy.get(this.continueShoppingButton).click();
    cy.allure().step('Continue Shopping clicked', false);
  }
}
