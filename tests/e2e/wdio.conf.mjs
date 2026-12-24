export const config = {
    runner: 'local',
    specs: ['./specs/**/*.spec.mjs'],
    maxInstances: 1,
    baseUrl: 'http://127.0.0.1:8000',
    capabilities: [
        {
            browserName: 'chrome',
            'goog:chromeOptions': {
                args: ['--headless=new', '--no-sandbox', '--disable-dev-shm-usage'],
            },
        },
    ],
    logLevel: 'warn',
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000,
    },
};
