/// <reference types="cypress" />
it('Files Module Test,', ()=> {
    
        cy.visit('https://dev.otplx.com/')
        cy.get('#email').type("cm@oplandtech.com")
        cy.get('#password').type("Otpl2016*")
        cy.get('.MuiButtonBase-root').click()
        cy.get('.submenu > :nth-child(2)').click()
        cy.get('.MuiTabs-list > :nth-child(7)').click()
        cy.get('.app-button').click()
        cy.get('#mui-component-select-document_type').click()
        cy.get('[data-value="PAN"]').click()
        cy.get(':nth-child(2) > .customformfield').type("ABCDE1234F")
        cy.get('.customformfield-date > .MuiFormControl-root > .MuiInputBase-root').type("11-04-2025")
        cy.get(':nth-child(4) > .customformfield').type("258469713")
        cy.get(':nth-child(5) > .customformfield-select').click()
        cy.get('[data-value="India"]').click()
        //cy.get(':nth-child(6) > .customformfield-select').click()
        cy.get('.MuiButton-contained').click()
        

        
    
    })


// before(() => {

//   cy.visit('https://dev.otplx.com/')
//   cy.get('#email').type("ashwini.kolipaka@oplandtech.com")
//   cy.get('#password').type("Abcd1234*")
//     cy.get('.MuiButtonBase-root').click()
//     })



// it('test #1', () => {
//   cy.get('.submenu > :nth-child(2)').click()
//         cy.get('.MuiTabs-list > :nth-child(7)').click()
//         cy.get('.app-button').click()
//         cy.get('#mui-component-select-document_type').click()
//         cy.get('.MuiButton-outlined').click()
// })

// it('test #2', () => {
//   cy.get('.submenu > :nth-child(2) > .menu-txt').click()
//         cy.get(':nth-child(3) > .tablabel').click()
//         cy.get('.app-button').click()
//         cy.get('.css-bxmf2y > .MuiFormControlLabel-root').click()
//         cy.get(':nth-child(1) > .MuiSelect-select > .MuiBox-root').click()
//         cy.get('[data-value="139"]').click()
//         cy.get('.css-pvpu0f > .MuiSelect-select').click()
//         cy.get('[data-value="341"]').click()
// })

