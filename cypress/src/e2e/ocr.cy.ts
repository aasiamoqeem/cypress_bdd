describe('OCR Example with Cypress + Tesseract.js', () => {
  it('should extract text from an image', () => {
    cy.visit('https://the-internet.herokuapp.com/login'); // sample page

    // Set consistent viewport
    cy.viewport(1280, 720);

    // Capture screenshot of the "Login Page" heading (only the element, scaled)
    cy.get('h2')
      .screenshot('heading', { capture: 'runner', scale: true })
      .then(() => cy.wait(200))
      .then(() => {
        // Run OCR task
        cy.task('ocrImage', 'cypress/screenshots/ocr.cy.ts/heading.png')
          .then((text) => {
            if (typeof text === 'string') {
              cy.log("Extracted text: " + text);
              expect(text).to.contain("Login Page");
            } else {
              throw new Error('OCR did not return text');
            }
          });
      });
  });
});
