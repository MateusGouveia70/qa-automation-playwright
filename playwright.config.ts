import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();


export default defineConfig({
  testDir: './tests', //Localização dos testes
  fullyParallel: true, // Permite execução paralela
  forbidOnly: !!process.env.CI, //Impede testes .only no CI
  retries: process.env.CI ? 2 : 0, //Tenta novamente testes que falharem no CI
  workers: 1,
  //workers: process.env.CI ? 2 : undefined, //Controla processos paralelos
  reporter: 'html', //Gera relatório HTML
  use: {
    baseURL: process.env.BASE_URL,
    trace: 'retain-on-failure', //Registra execução para investigação
    screenshot: 'only-on-failure', //Registra um screenshot
    video: 'retain-on-failure' //Grava testes que falham
    
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    /*{
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    */
    
  ],
});
