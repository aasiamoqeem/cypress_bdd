// cypress/src/e2e/steps/productsSteps.ts
import { Given, Then } from '@badeball/cypress-cucumber-preprocessor';
import { Products } from '../../src/pages/Products';

let productPage: Products;

Given('I click on the "Products" button', () => {
  productPage = new Products();
  
  cy.allure().step('Click Products link', false);
  productPage.clickProductLink();
  cy.allure().step('Products link clicked', false);
});

Then('I should be navigated to the ALL PRODUCTS page successfully', () => {
  const expectedUrl = `${Cypress.env('BASE_URL')}products`;
  
  cy.allure().step(`Expected URL: ${expectedUrl}`, false);
  cy.url().should('eq', expectedUrl);
  cy.allure().step('Navigated to Products URL successfully', false);
});
