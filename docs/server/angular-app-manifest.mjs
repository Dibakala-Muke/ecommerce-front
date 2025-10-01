
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
<<<<<<< HEAD
  baseHref: '/moda-style/',
=======
  baseHref: '',
>>>>>>> b20adbf (Ajout du dossier docs)
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
<<<<<<< HEAD
    "route": "/moda-style"
  },
  {
    "renderMode": 2,
    "route": "/moda-style/about"
  },
  {
    "renderMode": 2,
    "route": "/moda-style/contact"
  },
  {
    "renderMode": 2,
    "route": "/moda-style/promotion"
  },
  {
    "renderMode": 2,
    "route": "/moda-style/panier"
  },
  {
    "renderMode": 2,
    "route": "/moda-style/hommes"
  },
  {
    "renderMode": 2,
    "route": "/moda-style/femmes"
  },
  {
    "renderMode": 2,
    "route": "/moda-style/enfants"
  },
  {
    "renderMode": 2,
    "route": "/moda-style/single"
  },
  {
    "renderMode": 2,
    "route": "/moda-style/register"
  },
  {
    "renderMode": 2,
    "route": "/moda-style/login"
=======
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/about"
  },
  {
    "renderMode": 2,
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "route": "/promotion"
  },
  {
    "renderMode": 2,
    "route": "/panier"
  },
  {
    "renderMode": 2,
    "route": "/hommes"
  },
  {
    "renderMode": 2,
    "route": "/femmes"
  },
  {
    "renderMode": 2,
    "route": "/enfants"
  },
  {
    "renderMode": 2,
    "route": "/single"
  },
  {
    "renderMode": 2,
    "route": "/register"
  },
  {
    "renderMode": 2,
    "route": "/login"
>>>>>>> b20adbf (Ajout du dossier docs)
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
<<<<<<< HEAD
    'index.csr.html': {size: 7458, hash: '3085a3c98eeccedd14cc45e312a51c5ec4e9e23f534ec532ccd4d9d6c2478007', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1026, hash: '38fe934a38625ae10071195ab67c4a0a7e26b706d7b29991b30e2d3d57aaf25a', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'about/index.html': {size: 44856, hash: '2e54e745377569269cdbdb5a5a492afec207f5af7e2350b8c2fe7e0b55979bcb', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'panier/index.html': {size: 51842, hash: 'bd997acdde5566854ae26528777e47c9c788888ed8ac9fcd01c22524fa5d0180', text: () => import('./assets-chunks/panier_index_html.mjs').then(m => m.default)},
    'hommes/index.html': {size: 61898, hash: '971fb9f60fc8f8b06350498e6c09c481a58a8f675878f85229e33a34a4cf48e9', text: () => import('./assets-chunks/hommes_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 38426, hash: '76e0a3b440d36e95b1a62ba51efdb75d6e7d2cf040ecc592794d309a6eda174c', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'promotion/index.html': {size: 46810, hash: 'e99248a30c70767ab1feffe9e98c214f95c59c01d8c3d498486e998f385a3829', text: () => import('./assets-chunks/promotion_index_html.mjs').then(m => m.default)},
    'femmes/index.html': {size: 57189, hash: 'e1e03a192d3026e21cd19074615186956e46f2432c2e7c3847f3818cec811e29', text: () => import('./assets-chunks/femmes_index_html.mjs').then(m => m.default)},
    'enfants/index.html': {size: 61900, hash: 'b35cfa8fa58505affe7528ed8df450807524b889626e55b42b6b3d18696fdb9b', text: () => import('./assets-chunks/enfants_index_html.mjs').then(m => m.default)},
    'register/index.html': {size: 37724, hash: 'e7c8e0e92badf96c5a970fd8fd8a67779e4796423aebbb37a3b3b1b38987b4b3', text: () => import('./assets-chunks/register_index_html.mjs').then(m => m.default)},
    'login/index.html': {size: 35460, hash: '151084ffeafd3b57176d3f2a4883b3f6147ba867f924fc13cbdd8dda2b8c1397', text: () => import('./assets-chunks/login_index_html.mjs').then(m => m.default)},
    'single/index.html': {size: 44165, hash: '2fb7ecf2bc3ad3def6010e705fdc82092f13c85b60c450d929dd74f01a862c8a', text: () => import('./assets-chunks/single_index_html.mjs').then(m => m.default)},
    'index.html': {size: 54506, hash: '31e1f8a50636aa66977742855a80e3f6fed194e83a527989817bca77ccb76289', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
=======
    'index.csr.html': {size: 7446, hash: 'bd3d2e8181054c5b858f17542380c61bb0d8642c8b7e1cc7a2fece307614f7e4', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1014, hash: 'd004b21763f1d6b7b8add06654e4d5d89839d1100d7191876c0c2bdeb11a483e', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 54414, hash: '2286a1611fe6a071897bda6eae8c2c81aa4323b3660181aaf6b2203a7e1b9611', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'about/index.html': {size: 44764, hash: '6187073ab135557ad9c770a5dcae62110c5372594d4eca8ee13dfc2845add0a8', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 38323, hash: '30373c9562925b4b43a7490c521207c5e58d36806730c76ee27564e6f96b85f2', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'promotion/index.html': {size: 46707, hash: '410d6530abebe9f490d2017a9b8ec62f57dfc4a427d7fc273d36cc34fe79aa25', text: () => import('./assets-chunks/promotion_index_html.mjs').then(m => m.default)},
    'panier/index.html': {size: 51750, hash: '5f05e293b28077953371192580e3c0e4f55e32d5c51007839bb65b857979b5ff', text: () => import('./assets-chunks/panier_index_html.mjs').then(m => m.default)},
    'hommes/index.html': {size: 61806, hash: '23977b49c8afe5829d3ff661ba9f25c3d647a09c13f3938104b1eb61d57d3455', text: () => import('./assets-chunks/hommes_index_html.mjs').then(m => m.default)},
    'femmes/index.html': {size: 57097, hash: 'e191a2d9aff11f0e152dfabcde0d0c0fa84e85a5a67dfd1a15cc97edf9d67061', text: () => import('./assets-chunks/femmes_index_html.mjs').then(m => m.default)},
    'single/index.html': {size: 44073, hash: '80255d9f3e5c2cefb0f42a43bfbdf2e725ff7a6eb9cacd96365bdb3fae099dfb', text: () => import('./assets-chunks/single_index_html.mjs').then(m => m.default)},
    'register/index.html': {size: 37632, hash: 'cf7577fa10a698adce390f453d0cd6da7bbf898ab7a53a14622e751e0f90bc9b', text: () => import('./assets-chunks/register_index_html.mjs').then(m => m.default)},
    'login/index.html': {size: 35368, hash: 'a9bddffdda2f08ba5c14bff5570d3d971af1e626b183e673a05a3e0e1fc85e67', text: () => import('./assets-chunks/login_index_html.mjs').then(m => m.default)},
    'enfants/index.html': {size: 61808, hash: 'd7ff08897d8a585f438f2355130ae65964f0b6a189ca1776b787b0dd5efd0e08', text: () => import('./assets-chunks/enfants_index_html.mjs').then(m => m.default)},
>>>>>>> b20adbf (Ajout du dossier docs)
    'styles-JXFSCCLM.css': {size: 31737, hash: 'Tbb7RY6OiiE', text: () => import('./assets-chunks/styles-JXFSCCLM_css.mjs').then(m => m.default)}
  },
};
