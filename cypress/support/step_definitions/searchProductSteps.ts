// cypress/src/e2e/steps/productsSteps.ts
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { Products } from '../../src/pages/Products';

let productPage: Products;

When('I search for the product {string}', (productName: string) => {
  productPage = new Products();
  cy.allure().step(`Search for product: ${productName}`, false);
  productPage.searchProduct(productName);
  cy.log(`Successfully searched Product - ${productName}`);
});

Then('I should see the "SEARCHED PRODUCTS" section visible', () => {
  cy.allure().step('Verify SEARCHED PRODUCTS section is visible', false);
  cy.get(productPage.searchHeading).should('be.visible');
  cy.log('SEARCHED PRODUCTS section is visible');
});

Then('I should see all products related to "T-Shirt" are visible', () => {
  cy.allure().step('Verify all T-Shirt products are visible', false);
  cy.get(productPage.totalProducts).should('have.length', 3).then(($products) => {
    cy.log(`Total Count of Product is - ${$products.length}`);
  });
});
