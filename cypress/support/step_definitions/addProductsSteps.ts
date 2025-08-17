import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { Products } from '../../src/pages/Products';
import { Cart } from '../../src/pages/Cart';

let productPage: Products;
let cartPage: Cart;

Then('I hover over the first product and click "Add to cart"', () => {
  productPage = new Products();

  cy.get(productPage.product1)
    .should('be.visible')
    .scrollIntoView()
    .trigger('mouseover');
  cy.allure().step('Hovering on Product1', false);

  cy.get(productPage.addtoCart1).scrollIntoView().click();
  cy.allure().step('Product1 added to cart', false);
});

Then('I click the "Continue Shopping" button', () => {
  cy.get(productPage.continueShoppingButton).click();
  cy.allure().step('Continue Shopping button clicked', false);
});

Then('I hover over the second product and click "Add to cart"', () => {
  cy.get(productPage.product2).scrollIntoView().trigger('mouseover');
  cy.allure().step('Hovering on Product2', false);

  cy.get(productPage.addtoCart2).click();
  cy.allure().step('Product2 added to cart', false);
});

Then('I click the "View Cart" button', () => {
  cartPage = new Cart();
  cy.get(cartPage.viewCart).click();
  cy.allure().step('View Cart clicked successfully', false);
});

Then('I should see both products added to the cart', () => {
  cy.get(cartPage.product1Row).should('contain.text', 'Blue Top');
  cy.get(cartPage.product2Row).should('contain.text', 'Men Tshirt');
  cy.allure().step('Both products are shown on Cart page', false);
});

Then('I should see correct prices, quantities and total prices for the products', () => {
  // Product 1
  cy.get(cartPage.product1Price).should('have.text', 'Rs. 500');
  cy.get(cartPage.product1Quantity).should('have.text', '1');
  cy.get(cartPage.product1Total).should('have.text', 'Rs. 500');
  cy.allure().step('Product1 - Price, Quantity and Total are correct', false);

  // Product 2
  cy.get(cartPage.product2Price).should('have.text', 'Rs. 400');
  cy.get(cartPage.product2Quantity).should('have.text', '1');
  cy.get(cartPage.product2Total).should('have.text', 'Rs. 400');
  cy.allure().step('Product2 - Price, Quantity and Total are correct', false);

  // Delete products from cart
  cy.get(cartPage.product2Delete).click();
  cy.get(cartPage.product1Delete).click();
  cy.allure().step('Products removed from cart', false);
});
