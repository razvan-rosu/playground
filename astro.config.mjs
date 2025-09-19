// @ts-check
import { defineConfig } from 'astro/config';

import { Window } from "happy-dom";

const window = new Window();
global.window = window;
global.document = window.document;
global.HTMLElement = window.HTMLElement;
global.customElements = window.customElements;


export default defineConfig({
    integrations: [],
});
