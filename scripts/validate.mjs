import {readJSON,validateConfig} from './core.mjs';
validateConfig(await readJSON('config/project.json'),await readJSON('config/requirements.json'),await readJSON('config/coordination.json'));
console.log('Configuración válida');
