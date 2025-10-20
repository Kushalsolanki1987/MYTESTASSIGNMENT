const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const selectors = require('../../utils/selectors');

Given('the weather forecast API is available', async function() {
    await this.page.route('**/api/weather', async route => {
        const weatherData = require('../../mocks/weatherResponse.json');
        await route.fulfill({ json: weatherData });
    });
});

Given('the city suggestions database is populated', async function() {
    await this.page.route('**/api/cities', async route => {
        const citiesData = require('../../mocks/autocompleteResponse.json');
        await route.fulfill({ json: citiesData });
    });
});

When('I type {string} in the search box', async function(searchText) {
    await this.page.fill(selectors.searchInput, searchText);
});

Then('I should see suggestions including:', async function(dataTable) {
    const suggestions = await this.page.$$(selectors.suggestionItem);
    const expectedCities = dataTable.raw().map(row => row[0]);
    
    for (const city of expectedCities) {
        const suggestion = await this.page.locator(`${selectors.suggestionItem}:has-text("${city}")`);
        await expect(suggestion).toBeVisible();
    }
});

When('I select {string} from the suggestions', async function(city) {
    await this.page.click(`${selectors.suggestionItem}:has-text("${city}")`);
});

Then('I should receive activity rankings for the next {int} days', async function(days) {
    const dayElements = await this.page.$$(selectors.dayRanking);
    expect(dayElements.length).toBe(days);
});

// Add more step definitions as needed