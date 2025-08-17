import { Before, After } from '@badeball/cypress-cucumber-preprocessor';
import { LoginPage } from '../../src/pages/LoginPage';

interface LoginUser {
  loginType: string;
  email: string;
  password: string;
}

const storagePath = 'cypress/fixtures/localStorage.json';

// Run for all tests except @login
Before({ tags: 'not @login' }, function (scenario) {
  const isGui = scenario.pickle.tags.some(tag => tag.name === '@gui');
  if (!isGui) return;

  cy.allure().step('Starting GUI test with persistent UI login', false);

  cy.task('fileExists', storagePath).then((exists) => {
    if (exists) {
      cy.allure().step('localStorage file exists, restoring session', false);
      cy.readFile<Record<string, string>>(storagePath).then((data) => {
        cy.visit('/').then(() => {
          cy.window().then((win) => {
            Object.entries(data).forEach(([key, value]) => {
              win.localStorage.setItem(key, value);
            });
          });
        });
      });
    } else {
      cy.allure().step('No saved localStorage found, performing UI login', false);
      performUiLogin();
    }
  });
});

// Function to perform UI login and save localStorage
function performUiLogin() {
  const loginPage = new LoginPage();

  cy.fixture('login.json').then((loginData: LoginUser[]) => {
    const validUser = loginData.find((u) => u.loginType === 'valid');
    if (!validUser) throw new Error('No valid login user found in fixture');

    cy.allure().step('Performing UI login', false);

    // Perform UI login
    loginPage.clickLoginLink();
    loginPage.clickLoginButton(validUser.email, validUser.password);

    // Wait for logout button as confirmation
    cy.get(loginPage.logoutButton, { timeout: 10000 }).should('be.visible');

    // Save the entire localStorage
    cy.window({ log: false }).then((win) => {
      const storageDump: Record<string, string> = {};
      for (let i = 0; i < win.localStorage.length; i++) {
        const key = win.localStorage.key(i);
        if (key) {
          storageDump[key] = win.localStorage.getItem(key) as string;
        }
      }
      cy.allure().step('Saving localStorage to file', false);
      cy.writeFile(storagePath, storageDump);
    });
  });
}

// GUI teardown
After({ tags: '@gui' }, () => {
  const test = Cypress.currentTest as any;
  if (test?.state === 'failed') {
    cy.allure().step('Test failed, capturing screenshot', false);
    cy.screenshot();
  }
  cy.allure().step('Finished GUI test', false);
});

// API setup
Before({ tags: '@api' }, () => {
  cy.allure().step('Starting API test', false);
});

// API teardown
After({ tags: '@api' }, () => {
  cy.allure().step('Finished API test', false);
});
