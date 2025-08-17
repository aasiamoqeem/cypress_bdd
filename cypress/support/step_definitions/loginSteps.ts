import { Given, When, Then, Before } from '@badeball/cypress-cucumber-preprocessor';
import { LoginPage } from '../../src/pages/LoginPage';
import '@shelex/cypress-allure-plugin';

interface LoginUser {
  loginType: string;
  email: string;
  password: string;
}

let loginPage: LoginPage;
let loginData: LoginUser[];
let loggedInEmail: string;

// Load fixture before any scenario
Before(() => {
  cy.allure().step('Loading login fixture data', false);
  cy.fixture('login.json').then((data) => {
    loginData = data as LoginUser[];
  });
});

Given('I navigate to the login page', () => {
  cy.allure().step('Navigate to login page', false);
  loginPage = new LoginPage();
  loginPage.clickLoginLink();
});

When('I login using {string} credentials', (loginType: string) => {
  cy.allure().step(`Login using "${loginType}" credentials`, false);

  const user = loginData.find((u) => u.loginType === loginType);
  if (!user) {
    throw new Error(`No user found for loginType "${loginType}"`);
  }

  loggedInEmail = user.email;
  loginPage.clickLoginButton(user.email, user.password);
});

Then('I should see the {string} login result', (loginType: string) => {
  if (loginType === 'valid') {
    cy.allure().step(`${loggedInEmail} should be logged in`, false);
    loginPage.getLoggedInText().should('be.visible');

    cy.allure().step(`${loggedInEmail} logging out`, false);
    loginPage.clickLogoutButton();
  } else {
    cy.allure().step(`${loggedInEmail} should see error message`, false);
    loginPage.getErrorMessage().should('be.visible');
  }
});
