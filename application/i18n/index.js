const fs = require("fs");
const path = require("path");

class I18n {
    constructor(defaultLanguage = "es-ES") {
        this.defaultLanguage = defaultLanguage;
        this.currentLanguage = defaultLanguage;
        this.translations = {};
    }

    load(language) {
        const filePath = path.join(
            __dirname,
            "../locales",
            `${language}.json`
        );

        if (!fs.existsSync(filePath)) {
            console.warn(`Language not found: ${language}`);
            return false;
        }

        this.translations = JSON.parse(
            fs.readFileSync(filePath, "utf8")
        );

        this.currentLanguage = language;
        return true;
    }

    get(key) {
        return key.split(".").reduce(
            (obj, part) => obj?.[part],
            this.translations
        ) ?? key;
    }

    setLanguage(language) {
        return this.load(language);
    }

    getLanguage() {
        return this.currentLanguage;
    }
}

module.exports = I18n;