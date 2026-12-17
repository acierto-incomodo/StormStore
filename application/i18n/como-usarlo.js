const I18n = require("./i18n");

const i18n = new I18n("es-ES");

i18n.load("es-ES");

console.log(i18n.get("common.save"));
// Guardar

console.log(i18n.get("settings.title"));
// Configuración

i18n.setLanguage("en-US");

console.log(i18n.get("common.save"));
// Save