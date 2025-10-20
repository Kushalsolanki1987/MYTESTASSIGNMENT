module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: ['tests/step-definitions/*.js'],
    format: ['progress-bar', 'html:cucumber-report.html'],
    formatOptions: { snippetInterface: 'async-await' },
    paths: ['bdd-scenarios.feature'],
    publishQuiet: true
  }
}