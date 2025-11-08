/// <reference types="cypress" />
it('Jobs Test,', ()=> {
    
        cy.visit('https://dev.otplx.com/')
        cy.get('#email').type("cm@oplandtech.com")
        cy.get('#password').type("Otpl2016*")
        cy.get('.MuiButtonBase-root').click()
        cy.get('.submenu > :nth-child(2)').click()
        cy.get(':nth-child(1) > .tablabel').click()
        cy.get('.cc-header > :nth-child(2) > :nth-child(2) > svg').click()
        cy.get('#mui-component-select-nationality').click()
        cy.get('[data-value="Indian"]').click()
        cy.get('.MuiButton-contained').click()
        

});
