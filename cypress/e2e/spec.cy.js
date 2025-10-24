/// <reference types="cypress" />

describe('Github Shop', () => {

  beforeEach(() => {
    cy.viewport(1920, 1080)

    cy.visit('https://thegithubshop.com/')
  })

  it('Deve visualizar todos os produtos', () => {
    cy.contains('All Products').click()
    cy.get('.collection-category-menu').should('be.visible')
    cy.get('[data-component="facet-form"]').should('be.visible')
    cy.get('#product-grid').should('be.visible')
    cy.get('#product-grid').find('ul li').should('have.length', 7)
  });

  it('Deve buscar por pullover e exibir roupas longas', () => {
    cy.get('[aria-label="Search icon"]').click()
    cy.get('#header-search').type('pullover{enter}')
    cy.get('.results-display').should('be.visible')
    cy.get('.results-display').find('ul li').should('have.length', 6)
  });

  it('Deve exibir mensagem de erro ao pesquisar por produto não existente', () => {
    cy.get('[aria-label="Search icon"]').click()
    cy.get('#header-search').type('TESTESTESTE{enter}')
    cy.get('[data-component="search-header"]').should('be.visible')
    cy.get('[data-component="search-header"]').should('contain.text', 'No results for “TESTESTESTE”')
  });

  it('Deve buscar por Denik Layflat e clicar no produto Denik Layflat Notebook', () => {
    cy.get('[aria-label="Search icon"]').click()
    cy.get('#header-search').type('Denik Layflat{enter}')
    cy.get('.results-display').should('be.visible')
    cy.get('.results-display').find('ul li').should('have.length', 1)
    cy.get('[data-component="product-card"]').click()
    cy.get('.product-detail-gallery').should('be.visible')
    cy.contains('Denik Layflat Notebook')
    cy.contains('$12.00')
  });

  it('Deve adicionar o produto ao carrinho', () => {
    cy.get('[aria-label="Search icon"]').click()
    cy.get('#header-search').type('Denik Layflat{enter}')
    cy.get('[data-component="product-card"]').click()

    cy.get('[data-component="atc-button"]').click()
    cy.get('.header-cart__count').should('have.text', '1')
  });

  it('Deve conseguir visualizar o carrinho', () => {
    cy.get('[aria-label="Search icon"]').click()
    cy.get('#header-search').type('Denik Layflat{enter}')
    cy.get('[data-component="product-card"]').click()

    cy.get('[data-component="atc-button"]').click()
    cy.get('[data-component="header-cart-control"]').click()

    cy.contains('Your item comes to $12.00')
  });

  it('Deve ser redirecionado para o checkout', () => {
    cy.get('[aria-label="Search icon"]').click()
    cy.get('#header-search').type('Denik Layflat{enter}')
    cy.get('[data-component="product-card"]').click()

    cy.get('[data-component="atc-button"]').click()
    cy.get('[data-component="header-cart-control"]').click()

    cy.get('button[name="checkout"]').eq(0).click()

    cy.url().should('include', '/checkouts')
  });
});


