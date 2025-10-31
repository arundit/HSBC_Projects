Cypress.on('uncaught:exception', (err, runnable) => {
    return false
})

describe('HSBC credit crad', () => {
    it('credit card functionality testing', () => {
        cy.visit('https://www.hsbc.co.in/')
        cy.xpath("(//li[@class='header-main-navigation-item']//descendant::span[text()='Banking'])[1]")
            .click()
        cy.xpath("(//a[@aria-label='HSBC Taj Credit Card'])[1]").should('be.visible')

        cy.xpath("(//a[@aria-label='HSBC Taj Credit Card'])[1]").click()
        cy.xpath("//h1[normalize-space()='HSBC Taj Credit Card']").should('contains', 'HSBC Taj Credit Card')

        cy.url().should('include', 'https://www.hsbc.co.in/credit-cards/products/taj/')
        cy.xpath("//h1[normalize-space()='HSBC Taj Credit Card']").should('contains', 'HSBC Taj Credit Card')
        cy.xpath("//div[@class='header-logo lg-2']//img").click()
        cy.title().should('eq','HSBC India - Credit Cards, NRI Services, Saving and Deposit')


    })
})