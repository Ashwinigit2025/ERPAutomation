/// <reference types="cypress" />
it('Jobs Test,', ()=> {
    
        cy.visit('https://dev.otplx.com/')
        cy.get('#email').type("cm@oplandtech.com")
        cy.get('#password').type("Otpl2016*")
        cy.get('.MuiButtonBase-root').click()
        cy.get('.submenu > :nth-child(2)').click()
        cy.get(':nth-child(4) > .tablabel').click()
        
        

});
