# CFS Assessment - Playwright Automation Framework

## Project Overview

This project contains UI and API automation tests developed using Playwright with TypeScript.

The framework covers:
- Amazon India UI automation scenarios
- REST API CRUD automation using PetStore API

---

## Technology Stack

| Tool | Purpose |
|------|---------|
| Playwright | UI and API automation |
| TypeScript | Programming language |
| Node.js | Runtime environment |
| npm | Package management |

---

## Run all tests
npx playwright test

## UI Automation Scenarios
1. Amazon Homepage Validation

Test covers:
    Navigate to Amazon India homepage
    Verify page loads successfully
    Validate navigation elements:
    Logo
    Search box
    Cart
    Capture full-page screenshot


2. Category Navigation

Test covers:
    Navigate from homepage menu
    Click category
    Verify landing page
    Capture screenshot


3. Search Functionality

Test covers:
    Search for a product
    Verify search results page
    Validate searched keyword
    Capture screenshot


## API Automation Scenarios

API Base URL:  https://petstore.swagger.io/v2

CRUD operations covered:

1. Create Pet
Method: POST /pet
Validation:
    Response status
    Generated ID
    Pet name

2. Read Pet
Method: GET /pet/{petId}
Validation:
    ID matches
    Name matches

3. Update Pet
Method: PUT /pet
Validation:
    Updated name is reflected
    
4. Delete Pet
Method: DELETE /pet/{petId}
Validation:
    Delete response successful
    GET returns 404



## Screenshots are stored in:

screenshots folder

