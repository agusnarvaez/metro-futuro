// Claves de frontend: salen de .env.local en local y del secret BUILD_ENV en CI (bapps-workflows deploy-vps).
// ponytail: el sitio es demo de portfolio; EmailJS, reCAPTCHA, WhatsApp y la API de Metro Futuro no se usan.
const credentials = {
    contentful: {
        space: import.meta.env.REACT_APP_CONTENTFUL_SPACE,
        accessToken: import.meta.env.REACT_APP_CONTENTFUL_TOKEN
    },
    mapsKey: import.meta.env.REACT_APP_MAPS_KEY
}

export default credentials
