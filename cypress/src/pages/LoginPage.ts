export class LoginPage {
    // Selectors
    loginLink = 'a:contains("Signup / Login")';
    emailInput = 'form:contains("Login") [placeholder="Email Address"]';
    passwordInput = 'input[placeholder="Password"]';
    loginButton = 'button:contains("Login")';
    loggedInText = ':contains("Logged in as")';
    logoutButton = 'a:contains("Logout")'; // Added selector for logout

    // Navigate to login page
    clickLoginLink() {
      cy.log('Visiting home page...');
      cy.visit('/');
      cy.log('Looking for Signup / Login link...');
      cy.get(this.loginLink, { timeout: 10000 })
        .should('be.visible')
        .then(() => cy.log('Signup / Login link is visible, clicking...'))
        cy.get(this.loginLink).click();
    }

    // Perform login
    clickLoginButton(email: string, password: string) {
      cy.get(this.emailInput).click().type(email);
      cy.get(this.passwordInput).click().type(password);
      cy.get(this.loginButton).click();
    }

    // Logout method
    clickLogoutButton() {
      cy.get(this.logoutButton, { timeout: 10000 }).should('be.visible').click();
      // Wait for the login link to reappear, indicating logout is complete
      cy.get(this.loginLink, { timeout: 10000 }).should('be.visible');
    }

    // Get logged-in text element
    getLoggedInText() {
      return cy.get(this.loggedInText);
    }

    // Get error message element
    getErrorMessage() {
      return cy.contains('Your email or password is incorrect!');
    }
}
