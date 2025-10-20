# language: en
Feature: Activity Ranking API with City Search Suggestions

  Background: 
    Given the weather forecast API is available
    And the city suggestions database is populated

  @smoke
  Scenario: Search for a city with autocomplete suggestions
    When I type "Lo" in the search box
    Then I should see suggestions including:
      | London, UK        |
      | Los Angeles, USA  |
      | Lombok, Indonesia |
    And each suggestion should be clickable

  @regression
  Scenario: Get activity rankings for a valid city
    When I select "London, UK" from the suggestions
    Then I should receive activity rankings for the next 7 days
    And each day should include:
      | Date              |
      | Activity name     |
      | Rank (1-10)      |
      | Weather reasoning |
    And the activities should include:
      | Skiing              |
      | Surfing            |
      | Outdoor Sightseeing |
      | Indoor Sightseeing  |

  @regression
  Scenario: Validate activity ranking logic
    When I receive weather data for "London, UK":
      | temperature | precipitation | wind_speed | snow_depth |
      | 22         | 0             | 5          | 0          |
    Then "Outdoor Sightseeing" should have rank greater than 7
    And "Indoor Sightseeing" should have rank less than 5
    And the reasoning should mention "Clear skies and 22°C"

  @smoke
  Scenario: Handle invalid city input
    When I enter "InvalidCityName123"
    Then I should see "No matching cities found"
    And no weather forecast should be displayed

  @regression
  Scenario: Handle API timeout
    Given the weather forecast API is slow
    When I select "Paris, France" from the suggestions
    Then I should see a loading indicator
    And after 10 seconds I should see an error message
    And I should be able to retry the request