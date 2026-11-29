import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./e2e',use:{browserName:'chromium',headless:true,launchOptions:{args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}},webServer:{command:'npm run dev -- --host 127.0.0.1',url:'http://127.0.0.1:5173',reuseExistingServer:false},reporter:'list'});
