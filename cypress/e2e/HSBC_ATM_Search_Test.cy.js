Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
});


describe('HSBC ATM serach scenarios', () => {
    it('ATM search test case', () => {
        cy.visit('https://www.hsbc.bank.in/',{
             timeout: 60000,
            failOnStatusCode: false
        })
       
        cy.scrollTo('bottom')
        cy.contains('Find your nearest HSBC branch or ATM').click({ force: true })

        //using xpath
        //cy.xpath("(//ul[@class='footer-large']//li//child::a[contains(text(),'Find your nearest HSBC branch')])[2]").click()
        // validating url 

        // validating url

        cy.url().should('include', '/ways-to-bank/branches/')

        cy.origin('https://www.hsbc.co.in', () => {
            cy.get("h1[class='A-TYP38L-RW-ALL text-container text ']").should('contain.text', 'Branches & ATMs')
            cy.get("a[class='A-BTNP-RW-ALL']").click({ force: true })
            cy.wait(10000)
            cy.get('input#searchInput').type('India').type('{enter}')
            cy.contains('Knowledge city').should('be.visible')
            cy.get("button[aria-label='Show more results']").click()
            cy.contains('Bund Garden Road').should('be.visible')
            cy.get("a[class='social-image social-icon-instagram']").should('be.visible')
            cy.get("a[class='social-image social-icon-facebook']").should('be.visible')
            cy.get("a[class='social-image social-icon-twitter']").should('be.visible')
            cy.get("a[class='social-image social-icon-youtube']").should('be.visible')
            cy.get("div[class='header-logo lg-2']>a>img").click()
            cy.title().should('eq','HSBC India - Credit Cards, NRI Services, Saving and Deposit')

        })

    })
})