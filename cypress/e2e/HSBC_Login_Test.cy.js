Cypress.on('uncaught:exception', (err, runnable) => {
    return false
})

describe('HSBC Login Test', () => {

    it('log in functionality validations of HSBC application', () => {
        cy.visit('https://www.hsbc.bank.in/')
        cy.get("div[class='header-logo lg-2']>h1>img").should('be.visible')
        cy.title().should('eq', 'HSBC India - Credit Cards, NRI Services, Saving and Deposit')
        cy.get("ul>li>div[aria-label='Log on options']").click()
        cy.origin('https://www.hsbc.co.in', () => {

            cy.get("h2[class='pull-left heading t28l']>span").should('be.visibles')
            cy.get("button[id='username_submit_btn']").should('be.visible')
            cy.get("input[id='username']").type('arunditinida@zohomail.com')
            cy.get("input[id='rememberMe']").click()
            cy.get("span[class='icon icon-circle-help-solid help-icon']").should('be.visible')
            cy.get("span[class='icon icon-circle-help-solid help-icon']").click()
            cy.get("h3>span").should('have.text','Username')
            cy.get("span[class='icon icon-delete']").should('be.visible')
            cy.get("span[class='icon icon-delete']").click()



        })


    })
})