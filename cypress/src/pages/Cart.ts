// cypress/src/pages/Cart.ts
export class Cart {
    viewCart: string;
    cartLink: string;
    cartRows: string;
    product1Row: string;
    product1Price: string;
    product1Quantity: string;
    product1Total: string;
    product1Delete: string;
    product2Row: string;
    product2Price: string;
    product2Quantity: string;
    product2Total: string;
    product2Delete: string;
  
    constructor() {
      this.viewCart = 'u:contains("View Cart")';
      this.cartLink = 'a:contains("Cart")';
      this.cartRows = 'tbody > tr';
      this.product1Row = 'tr#product-1';
      this.product1Price = 'tr#product-1 .cart_price';
      this.product1Quantity = 'tr#product-1 .cart_quantity button';
      this.product1Total = 'tr#product-1 .cart_total_price';
      this.product1Delete = 'tr#product-1 a.cart_quantity_delete';
  
      this.product2Row = 'tr#product-2';
      this.product2Price = 'tr#product-2 .cart_price';
      this.product2Quantity = 'tr#product-2 .cart_quantity button';
      this.product2Total = 'tr#product-2 .cart_total_price';
      this.product2Delete = 'tr#product-2 a.cart_quantity_delete';
    }
  
    clickViewCart() {
      cy.allure().step('Click "View Cart"', false);
      cy.get(this.viewCart).click();
      cy.allure().step('"View Cart" clicked', false);
    }
  
    verifyProduct1(name: string, price: string, quantity: string, total: string) {
      cy.allure().step(`Verify Product1: ${name}`, false);
      cy.get(this.product1Row).should('contain.text', name);
      cy.get(this.product1Price).should('have.text', price);
      cy.get(this.product1Quantity).should('have.text', quantity);
      cy.get(this.product1Total).should('have.text', total);
      cy.allure().step('Product1 verified', false);
    }
  
    verifyProduct2(name: string, price: string, quantity: string, total: string) {
      cy.allure().step(`Verify Product2: ${name}`, false);
      cy.get(this.product2Row).should('contain.text', name);
      cy.get(this.product2Price).should('have.text', price);
      cy.get(this.product2Quantity).should('have.text', quantity);
      cy.get(this.product2Total).should('have.text', total);
      cy.allure().step('Product2 verified', false);
    }
  
    deleteProduct1() {
      cy.allure().step('Delete Product1 from cart', false);
      cy.get(this.product1Delete).click();
      cy.allure().step('Product1 deleted', false);
    }
  
    deleteProduct2() {
      cy.allure().step('Delete Product2 from cart', false);
      cy.get(this.product2Delete).click();
      cy.allure().step('Product2 deleted', false);
    }
  }
  