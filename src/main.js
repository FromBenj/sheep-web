import {mount} from 'svelte';
import './main.scss';
import App from './App.svelte';

export const app = mount(App, {
    target: document.getElementById('app'),
})

console.log("Let's goooo 🎢")