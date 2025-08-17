import { defineConfig } from 'cypress';
import * as dotenv from 'dotenv';
import { resolve } from 'path';
import createBundler from '@bahmutov/cypress-esbuild-preprocessor';
import { addCucumberPreprocessorPlugin } from '@badeball/cypress-cucumber-preprocessor';
import createEsbuildPlugin from '@badeball/cypress-cucumber-preprocessor/esbuild';
import allureWriter from '@shelex/cypress-allure-plugin/writer';
import * as fs from 'fs';
import Tesseract from 'tesseract.js';

// Load .env file
dotenv.config({ path: resolve(__dirname, 'cypress/src/config/.env') });

console.log('Loaded BASE_URL:', process.env.BASE_URL);

export default defineConfig({
  e2e: {
    specPattern: ['cypress/src/e2e/features/*', 'cypress/src/e2e/**/*.cy.ts' ],
    supportFile: 'cypress/support/e2e.ts',

    baseUrl: process.env.BASE_URL,
    env: {
      BASE_URL: process.env.BASE_URL,
      BASE_API_URL: process.env.BASE_API_URL,
      allure: true,
    },

    async setupNodeEvents(on, config) {
      // 1️⃣ Cucumber plugin
      await addCucumberPreprocessorPlugin(on, config);

      // 2️⃣ ESBuild preprocessor
      on(
        'file:preprocessor',
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      // 3️⃣ Allure writer
      allureWriter(on, config);

      // 4️⃣ Tasks
      on('task', {
        fileExists(path: string) {
          return fs.existsSync(path);
        },

        async ocrImage(imagePath: string) {
          if (!fs.existsSync(imagePath)) {
            return null;
          }
          try {
            const { data } = await Tesseract.recognize(imagePath, 'eng', {
              logger: (m) => console.log(m),
            });
            return data.text;
          } catch (err) {
            console.error('OCR error:', err);
            return null;
          }
        },
      });

      return config; // ✅ return config for Cypress
    },
  },
});
