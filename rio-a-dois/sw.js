// Service worker do Rio a dois: app inteiro offline + cache dos mapas e do clima.
const VERSION = '6c78e40a72';
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./app.js", "./css/app.css", "./vendor/leaflet.js", "./vendor/leaflet.css", "./fonts/inter-latin-400-normal.woff2", "./fonts/inter-latin-500-normal.woff2", "./fonts/inter-latin-600-normal.woff2", "./fonts/newsreader-latin-400-italic.woff2", "./fonts/newsreader-latin-400-normal.woff2", "./fonts/newsreader-latin-500-italic.woff2", "./fonts/newsreader-latin-500-normal.woff2", "./brand/apple-touch-icon.png", "./brand/favicon-16.png", "./brand/favicon-32.png", "./brand/favicon-48.png", "./brand/favicon.ico", "./brand/favicon.svg", "./brand/icone-app-192.png", "./brand/icone-app-512.png", "./brand/icone-maskable-192.png", "./brand/icone-maskable-512.png", "./brand/logo-horizontal-fundo-claro.svg", "./brand/logo-inicio-degrade.svg", "./brand/logo-vertical-degrade.svg", "./brand/simbolo-fundo-claro.svg", "./brand/simbolo-principal.svg"];
const IMAGES = ["./img/t/d0_0_0.webp", "./img/t/d0_0_1.webp", "./img/t/d0_0_2.webp", "./img/t/d0_0_4.webp", "./img/t/d0_0_6.webp", "./img/t/d0_0_7.webp", "./img/t/d0_2_0.webp", "./img/t/d0_2_1.webp", "./img/t/d0_2_2.webp", "./img/t/d0_3_0.webp", "./img/t/d0_3_1.webp", "./img/t/d0_3_2.webp", "./img/t/d0_4_0.webp", "./img/t/d0_4_1.webp", "./img/t/d0_4_10.webp", "./img/t/d0_4_11.webp", "./img/t/d0_4_12.webp", "./img/t/d0_4_13.webp", "./img/t/d0_4_14.webp", "./img/t/d0_4_15.webp", "./img/t/d0_4_16.webp", "./img/t/d0_4_17.webp", "./img/t/d0_4_18.webp", "./img/t/d0_4_19.webp", "./img/t/d0_4_2.webp", "./img/t/d0_4_3.webp", "./img/t/d0_4_4.webp", "./img/t/d0_4_5.webp", "./img/t/d0_4_6.webp", "./img/t/d0_4_7.webp", "./img/t/d0_4_9.webp", "./img/t/d1_10_0.webp", "./img/t/d1_10_1.webp", "./img/t/d1_10_10.webp", "./img/t/d1_10_2.webp", "./img/t/d1_10_3.webp", "./img/t/d1_10_4.webp", "./img/t/d1_10_5.webp", "./img/t/d1_10_6.webp", "./img/t/d1_10_7.webp", "./img/t/d1_10_8.webp", "./img/t/d1_10_9.webp", "./img/t/d1_12_0.webp", "./img/t/d1_12_1.webp", "./img/t/d1_12_2.webp", "./img/t/d1_12_3.webp", "./img/t/d1_12_5.webp", "./img/t/d1_12_6.webp", "./img/t/d1_13_0.webp", "./img/t/d1_13_1.webp", "./img/t/d1_13_10.webp", "./img/t/d1_13_2.webp", "./img/t/d1_13_3.webp", "./img/t/d1_13_5.webp", "./img/t/d1_13_6.webp", "./img/t/d1_13_7.webp", "./img/t/d1_13_8.webp", "./img/t/d1_13_9.webp", "./img/t/d1_15_0.webp", "./img/t/d1_15_1.webp", "./img/t/d1_15_10.webp", "./img/t/d1_15_12.webp", "./img/t/d1_15_13.webp", "./img/t/d1_15_14.webp", "./img/t/d1_15_15.webp", "./img/t/d1_15_2.webp", "./img/t/d1_15_3.webp", "./img/t/d1_15_4.webp", "./img/t/d1_15_5.webp", "./img/t/d1_15_7.webp", "./img/t/d1_15_8.webp", "./img/t/d1_16_0.webp", "./img/t/d1_16_1.webp", "./img/t/d1_16_2.webp", "./img/t/d1_16_3.webp", "./img/t/d1_16_6.webp", "./img/t/d1_17_0.webp", "./img/t/d1_17_1.webp", "./img/t/d1_18_0.webp", "./img/t/d1_18_1.webp", "./img/t/d1_18_5.webp", "./img/t/d1_18_6.webp", "./img/t/d1_19_0.webp", "./img/t/d1_1_0.webp", "./img/t/d1_1_1.webp", "./img/t/d1_1_2.webp", "./img/t/d1_1_3.webp", "./img/t/d1_1_4.webp", "./img/t/d1_1_5.webp", "./img/t/d1_1_6.webp", "./img/t/d1_1_7.webp", "./img/t/d1_1_8.webp", "./img/t/d1_1_9.webp", "./img/t/d1_2_0.webp", "./img/t/d1_2_1.webp", "./img/t/d1_2_2.webp", "./img/t/d1_2_3.webp", "./img/t/d1_2_4.webp", "./img/t/d1_2_5.webp", "./img/t/d1_3_0.webp", "./img/t/d1_3_1.webp", "./img/t/d1_3_2.webp", "./img/t/d1_3_4.webp", "./img/t/d1_3_5.webp", "./img/t/d1_3_6.webp", "./img/t/d1_3_7.webp", "./img/t/d1_3_8.webp", "./img/t/d1_4_0.webp", "./img/t/d1_4_1.webp", "./img/t/d1_4_2.webp", "./img/t/d1_4_3.webp", "./img/t/d1_4_5.webp", "./img/t/d1_4_6.webp", "./img/t/d1_4_7.webp", "./img/t/d1_4_8.webp", "./img/t/d1_4_9.webp", "./img/t/d1_5_0.webp", "./img/t/d1_5_1.webp", "./img/t/d1_5_3.webp", "./img/t/d1_5_4.webp", "./img/t/d1_5_5.webp", "./img/t/d1_5_6.webp", "./img/t/d1_6_0.webp", "./img/t/d1_6_1.webp", "./img/t/d1_6_12.webp", "./img/t/d1_6_13.webp", "./img/t/d1_6_14.webp", "./img/t/d1_6_15.webp", "./img/t/d1_6_16.webp", "./img/t/d1_6_17.webp", "./img/t/d1_6_18.webp", "./img/t/d1_6_19.webp", "./img/t/d1_6_2.webp", "./img/t/d1_6_20.webp", "./img/t/d1_6_21.webp", "./img/t/d1_6_22.webp", "./img/t/d1_6_23.webp", "./img/t/d1_6_24.webp", "./img/t/d1_6_3.webp", "./img/t/d1_6_4.webp", "./img/t/d1_6_5.webp", "./img/t/d1_6_6.webp", "./img/t/d1_6_8.webp", "./img/t/d1_6_9.webp", "./img/t/d1_7_0.webp", "./img/t/d1_7_1.webp", "./img/t/d1_7_10.webp", "./img/t/d1_7_11.webp", "./img/t/d1_7_12.webp", "./img/t/d1_7_13.webp", "./img/t/d1_7_14.webp", "./img/t/d1_7_15.webp", "./img/t/d1_7_16.webp", "./img/t/d1_7_17.webp", "./img/t/d1_7_2.webp", "./img/t/d1_7_3.webp", "./img/t/d1_7_4.webp", "./img/t/d1_7_5.webp", "./img/t/d1_7_6.webp", "./img/t/d1_7_7.webp", "./img/t/d1_7_9.webp", "./img/t/d1_8_0.webp", "./img/t/d1_9_0.webp", "./img/t/d1_9_1.webp", "./img/t/d1_9_2.webp", "./img/t/d1_9_3.webp", "./img/t/d1_9_5.webp", "./img/t/d1_9_6.webp", "./img/t/d1_9_7.webp", "./img/t/d1_9_8.webp", "./img/t/d2_0_0.webp", "./img/t/d2_0_2.webp", "./img/t/d2_0_3.webp", "./img/t/d2_0_5.webp", "./img/t/d2_10_0.webp", "./img/t/d2_10_1.webp", "./img/t/d2_10_11.webp", "./img/t/d2_10_12.webp", "./img/t/d2_10_2.webp", "./img/t/d2_10_3.webp", "./img/t/d2_10_4.webp", "./img/t/d2_10_6.webp", "./img/t/d2_10_7.webp", "./img/t/d2_10_9.webp", "./img/t/d2_11_0.webp", "./img/t/d2_11_1.webp", "./img/t/d2_11_2.webp", "./img/t/d2_11_3.webp", "./img/t/d2_12_0.webp", "./img/t/d2_12_1.webp", "./img/t/d2_12_10.webp", "./img/t/d2_12_11.webp", "./img/t/d2_12_12.webp", "./img/t/d2_12_13.webp", "./img/t/d2_12_3.webp", "./img/t/d2_12_4.webp", "./img/t/d2_12_5.webp", "./img/t/d2_12_6.webp", "./img/t/d2_12_7.webp", "./img/t/d2_12_8.webp", "./img/t/d2_12_9.webp", "./img/t/d2_13_0.webp", "./img/t/d2_13_1.webp", "./img/t/d2_13_10.webp", "./img/t/d2_13_12.webp", "./img/t/d2_13_13.webp", "./img/t/d2_13_14.webp", "./img/t/d2_13_15.webp", "./img/t/d2_13_16.webp", "./img/t/d2_13_17.webp", "./img/t/d2_13_2.webp", "./img/t/d2_13_3.webp", "./img/t/d2_13_4.webp", "./img/t/d2_13_5.webp", "./img/t/d2_13_7.webp", "./img/t/d2_13_8.webp", "./img/t/d2_13_9.webp", "./img/t/d2_14_0.webp", "./img/t/d2_15_0.webp", "./img/t/d2_15_2.webp", "./img/t/d2_15_4.webp", "./img/t/d2_15_5.webp", "./img/t/d2_15_6.webp", "./img/t/d2_15_7.webp", "./img/t/d2_15_8.webp", "./img/t/d2_15_9.webp", "./img/t/d2_1_0.webp", "./img/t/d2_2_0.webp", "./img/t/d2_2_1.webp", "./img/t/d2_2_10.webp", "./img/t/d2_2_11.webp", "./img/t/d2_2_12.webp", "./img/t/d2_2_13.webp", "./img/t/d2_2_14.webp", "./img/t/d2_2_15.webp", "./img/t/d2_2_16.webp", "./img/t/d2_2_17.webp", "./img/t/d2_2_18.webp", "./img/t/d2_2_19.webp", "./img/t/d2_2_2.webp", "./img/t/d2_2_20.webp", "./img/t/d2_2_21.webp", "./img/t/d2_2_22.webp", "./img/t/d2_2_23.webp", "./img/t/d2_2_24.webp", "./img/t/d2_2_25.webp", "./img/t/d2_2_3.webp", "./img/t/d2_2_4.webp", "./img/t/d2_2_5.webp", "./img/t/d2_2_6.webp", "./img/t/d2_2_7.webp", "./img/t/d2_2_8.webp", "./img/t/d2_2_9.webp", "./img/t/d2_3_0.webp", "./img/t/d2_3_1.webp", "./img/t/d2_3_2.webp", "./img/t/d2_3_3.webp", "./img/t/d2_5_1.webp", "./img/t/d2_5_2.webp", "./img/t/d2_5_3.webp", "./img/t/d2_6_0.webp", "./img/t/d2_7_0.webp", "./img/t/d2_7_1.webp", "./img/t/d2_7_11.webp", "./img/t/d2_7_12.webp", "./img/t/d2_7_2.webp", "./img/t/d2_7_3.webp", "./img/t/d2_7_4.webp", "./img/t/d2_7_5.webp", "./img/t/d2_7_8.webp", "./img/t/d2_8_0.webp", "./img/t/d2_8_1.webp", "./img/t/d2_8_10.webp", "./img/t/d2_8_11.webp", "./img/t/d2_8_14.webp", "./img/t/d2_8_15.webp", "./img/t/d2_8_16.webp", "./img/t/d2_8_2.webp", "./img/t/d2_8_3.webp", "./img/t/d2_8_4.webp", "./img/t/d2_8_5.webp", "./img/t/d2_8_8.webp", "./img/t/d2_8_9.webp", "./img/t/d2_9_0.webp", "./img/t/d2_9_1.webp", "./img/t/d3_0_0.webp", "./img/t/d3_0_1.webp", "./img/t/d3_0_10.webp", "./img/t/d3_0_11.webp", "./img/t/d3_0_12.webp", "./img/t/d3_0_13.webp", "./img/t/d3_0_14.webp", "./img/t/d3_0_15.webp", "./img/t/d3_0_3.webp", "./img/t/d3_0_4.webp", "./img/t/d3_0_5.webp", "./img/t/d3_0_6.webp", "./img/t/d3_0_8.webp", "./img/t/d3_0_9.webp", "./img/t/d3_10_0.webp", "./img/t/d3_10_1.webp", "./img/t/d3_10_2.webp", "./img/t/d3_10_3.webp", "./img/t/d3_10_4.webp", "./img/t/d3_10_5.webp", "./img/t/d3_11_0.webp", "./img/t/d3_11_1.webp", "./img/t/d3_11_10.webp", "./img/t/d3_11_2.webp", "./img/t/d3_11_4.webp", "./img/t/d3_11_5.webp", "./img/t/d3_11_6.webp", "./img/t/d3_11_7.webp", "./img/t/d3_11_8.webp", "./img/t/d3_11_9.webp", "./img/t/d3_12_0.webp", "./img/t/d3_12_1.webp", "./img/t/d3_12_11.webp", "./img/t/d3_12_2.webp", "./img/t/d3_12_3.webp", "./img/t/d3_12_4.webp", "./img/t/d3_12_5.webp", "./img/t/d3_12_8.webp", "./img/t/d3_12_9.webp", "./img/t/d3_14_0.webp", "./img/t/d3_14_1.webp", "./img/t/d3_14_2.webp", "./img/t/d3_14_3.webp", "./img/t/d3_15_0.webp", "./img/t/d3_15_1.webp", "./img/t/d3_15_2.webp", "./img/t/d3_15_4.webp", "./img/t/d3_15_5.webp", "./img/t/d3_1_0.webp", "./img/t/d3_1_1.webp", "./img/t/d3_1_2.webp", "./img/t/d3_1_3.webp", "./img/t/d3_1_4.webp", "./img/t/d3_1_5.webp", "./img/t/d3_1_6.webp", "./img/t/d3_2_0.webp", "./img/t/d3_2_1.webp", "./img/t/d3_2_10.webp", "./img/t/d3_2_11.webp", "./img/t/d3_2_12.webp", "./img/t/d3_2_13.webp", "./img/t/d3_2_14.webp", "./img/t/d3_2_15.webp", "./img/t/d3_2_16.webp", "./img/t/d3_2_17.webp", "./img/t/d3_2_2.webp", "./img/t/d3_2_3.webp", "./img/t/d3_2_4.webp", "./img/t/d3_2_5.webp", "./img/t/d3_2_6.webp", "./img/t/d3_2_7.webp", "./img/t/d3_2_8.webp", "./img/t/d3_2_9.webp", "./img/t/d3_3_0.webp", "./img/t/d3_3_1.webp", "./img/t/d3_3_11.webp", "./img/t/d3_3_12.webp", "./img/t/d3_3_2.webp", "./img/t/d3_3_3.webp", "./img/t/d3_3_4.webp", "./img/t/d3_3_5.webp", "./img/t/d3_3_6.webp", "./img/t/d3_3_7.webp", "./img/t/d3_3_8.webp", "./img/t/d3_3_9.webp", "./img/t/d3_5_0.webp", "./img/t/d3_5_1.webp", "./img/t/d3_5_2.webp", "./img/t/d3_5_3.webp", "./img/t/d3_6_0.webp", "./img/t/d3_6_1.webp", "./img/t/d3_8_0.webp", "./img/t/d3_8_1.webp", "./img/t/d3_8_2.webp", "./img/t/d3_9_0.webp", "./img/t/d3_9_1.webp", "./img/t/d3_9_12.webp", "./img/t/d3_9_14.webp", "./img/t/d3_9_15.webp", "./img/t/d3_9_16.webp", "./img/t/d3_9_17.webp", "./img/t/d3_9_18.webp", "./img/t/d3_9_19.webp", "./img/t/d3_9_2.webp", "./img/t/d3_9_20.webp", "./img/t/d3_9_21.webp", "./img/t/d3_9_3.webp", "./img/t/d3_9_4.webp", "./img/t/d3_9_5.webp", "./img/t/d3_9_6.webp", "./img/t/d3_9_7.webp", "./img/t/d3_9_8.webp", "./img/t/d4_0_0.webp", "./img/t/d4_0_1.webp", "./img/t/d4_0_2.webp", "./img/t/d4_0_4.webp", "./img/t/d4_10_0.webp", "./img/t/d4_10_1.webp", "./img/t/d4_10_10.webp", "./img/t/d4_10_11.webp", "./img/t/d4_10_12.webp", "./img/t/d4_10_13.webp", "./img/t/d4_10_14.webp", "./img/t/d4_10_15.webp", "./img/t/d4_10_16.webp", "./img/t/d4_10_17.webp", "./img/t/d4_10_2.webp", "./img/t/d4_10_3.webp", "./img/t/d4_10_4.webp", "./img/t/d4_10_5.webp", "./img/t/d4_10_6.webp", "./img/t/d4_10_8.webp", "./img/t/d4_10_9.webp", "./img/t/d4_11_0.webp", "./img/t/d4_11_1.webp", "./img/t/d4_11_11.webp", "./img/t/d4_11_12.webp", "./img/t/d4_11_13.webp", "./img/t/d4_11_14.webp", "./img/t/d4_11_15.webp", "./img/t/d4_11_2.webp", "./img/t/d4_11_3.webp", "./img/t/d4_11_4.webp", "./img/t/d4_11_5.webp", "./img/t/d4_11_6.webp", "./img/t/d4_11_7.webp", "./img/t/d4_11_8.webp", "./img/t/d4_11_9.webp", "./img/t/d4_12_0.webp", "./img/t/d4_12_1.webp", "./img/t/d4_12_10.webp", "./img/t/d4_12_12.webp", "./img/t/d4_12_13.webp", "./img/t/d4_12_14.webp", "./img/t/d4_12_15.webp", "./img/t/d4_12_16.webp", "./img/t/d4_12_17.webp", "./img/t/d4_12_2.webp", "./img/t/d4_12_3.webp", "./img/t/d4_12_4.webp", "./img/t/d4_12_5.webp", "./img/t/d4_12_7.webp", "./img/t/d4_12_8.webp", "./img/t/d4_12_9.webp", "./img/t/d4_13_0.webp", "./img/t/d4_13_1.webp", "./img/t/d4_13_11.webp", "./img/t/d4_13_12.webp", "./img/t/d4_13_13.webp", "./img/t/d4_13_14.webp", "./img/t/d4_13_15.webp", "./img/t/d4_13_16.webp", "./img/t/d4_13_17.webp", "./img/t/d4_13_18.webp", "./img/t/d4_13_2.webp", "./img/t/d4_13_3.webp", "./img/t/d4_13_4.webp", "./img/t/d4_13_5.webp", "./img/t/d4_13_6.webp", "./img/t/d4_13_8.webp", "./img/t/d4_13_9.webp", "./img/t/d4_14_0.webp", "./img/t/d4_14_1.webp", "./img/t/d4_15_0.webp", "./img/t/d4_15_1.webp", "./img/t/d4_15_10.webp", "./img/t/d4_15_12.webp", "./img/t/d4_15_13.webp", "./img/t/d4_15_2.webp", "./img/t/d4_15_3.webp", "./img/t/d4_15_4.webp", "./img/t/d4_15_5.webp", "./img/t/d4_15_7.webp", "./img/t/d4_15_8.webp", "./img/t/d4_15_9.webp", "./img/t/d4_16_0.webp", "./img/t/d4_16_1.webp", "./img/t/d4_16_10.webp", "./img/t/d4_16_11.webp", "./img/t/d4_16_2.webp", "./img/t/d4_16_4.webp", "./img/t/d4_16_6.webp", "./img/t/d4_16_8.webp", "./img/t/d4_16_9.webp", "./img/t/d4_18_0.webp", "./img/t/d4_18_2.webp", "./img/t/d4_18_3.webp", "./img/t/d4_18_4.webp", "./img/t/d4_18_6.webp", "./img/t/d4_18_7.webp", "./img/t/d4_19_0.webp", "./img/t/d4_19_1.webp", "./img/t/d4_1_0.webp", "./img/t/d4_1_1.webp", "./img/t/d4_1_11.webp", "./img/t/d4_1_12.webp", "./img/t/d4_1_13.webp", "./img/t/d4_1_14.webp", "./img/t/d4_1_15.webp", "./img/t/d4_1_2.webp", "./img/t/d4_1_3.webp", "./img/t/d4_1_4.webp", "./img/t/d4_1_5.webp", "./img/t/d4_1_8.webp", "./img/t/d4_1_9.webp", "./img/t/d4_20_0.webp", "./img/t/d4_3_0.webp", "./img/t/d4_3_2.webp", "./img/t/d4_3_3.webp", "./img/t/d4_3_4.webp", "./img/t/d4_4_0.webp", "./img/t/d4_4_1.webp", "./img/t/d4_4_10.webp", "./img/t/d4_4_14.webp", "./img/t/d4_4_15.webp", "./img/t/d4_4_16.webp", "./img/t/d4_4_17.webp", "./img/t/d4_4_18.webp", "./img/t/d4_4_19.webp", "./img/t/d4_4_2.webp", "./img/t/d4_4_3.webp", "./img/t/d4_4_4.webp", "./img/t/d4_4_7.webp", "./img/t/d4_4_8.webp", "./img/t/d4_4_9.webp", "./img/t/d4_5_0.webp", "./img/t/d4_5_1.webp", "./img/t/d4_5_2.webp", "./img/t/d4_5_3.webp", "./img/t/d4_5_6.webp", "./img/t/d4_6_0.webp", "./img/t/d4_6_1.webp", "./img/t/d4_6_10.webp", "./img/t/d4_6_12.webp", "./img/t/d4_6_13.webp", "./img/t/d4_6_14.webp", "./img/t/d4_6_3.webp", "./img/t/d4_6_4.webp", "./img/t/d4_6_5.webp", "./img/t/d4_6_6.webp", "./img/t/d4_6_7.webp", "./img/t/d4_6_8.webp", "./img/t/d4_6_9.webp", "./img/t/d4_7_0.webp", "./img/t/d4_7_1.webp", "./img/t/d4_7_2.webp", "./img/t/d4_7_3.webp", "./img/t/d4_9_0.webp", "./img/t/d4_9_1.webp", "./img/t/d4_9_3.webp", "./img/t/d4_9_4.webp", "./img/t/d4_9_5.webp", "./img/t/d4_9_6.webp", "./img/t/d5_0_0.webp", "./img/t/d5_0_1.webp", "./img/t/d5_0_10.webp", "./img/t/d5_0_11.webp", "./img/t/d5_0_3.webp", "./img/t/d5_0_5.webp", "./img/t/d5_0_6.webp", "./img/t/d5_0_7.webp", "./img/t/d5_0_8.webp", "./img/t/d5_0_9.webp", "./img/t/d5_2_0.webp", "./img/t/d5_2_2.webp", "./img/ai_capa_ter.webp", "./img/capa-casal.webp", "./img/hotel.webp", "./img/p_mureta_urca.webp"];
const CORE_CACHE = 'rio-core-' + VERSION;
const IMG_CACHE = 'rio-img-v2';
const TILE_CACHE = 'rio-tiles-v1';
const API_CACHE = 'rio-api-v1';
const MAX_TILES = 5000;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CORE_CACHE);
    await c.addAll(CORE);
    // imagens do guia: em segundo plano, sem travar a instalação
    const ic = await caches.open(IMG_CACHE);
    await Promise.all(IMAGES.map(async u => { if (!(await ic.match(u))) { try { await ic.add(u); } catch {} } }));
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if ((k.startsWith('rio-core-') && k !== CORE_CACHE) || k === 'rio-img-v1') await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });

async function trimTiles() {
  const c = await caches.open(TILE_CACHE);
  const keys = await c.keys();
  if (keys.length > MAX_TILES) for (const k of keys.slice(0, keys.length - MAX_TILES)) await c.delete(k);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Mapas do OpenStreetMap: cache primeiro, guarda tudo o que já foi visto
  if (url.hostname.endsWith('tile.openstreetmap.org')) {
    e.respondWith((async () => {
      const c = await caches.open(TILE_CACHE);
      const hit = await c.match(req.url);
      if (hit) return hit;
      try {
        const res = await fetch(req.url, { mode: 'cors', credentials: 'omit' });
        if (res.ok) { c.put(req.url, res.clone()); if (Math.random() < 0.05) trimTiles(); }
        return res;
      } catch { return new Response('', { status: 504 }); }
    })());
    return;
  }

  // Clima: rede primeiro, cópia guardada para usar offline
  if (url.hostname === 'api.open-meteo.com') {
    e.respondWith((async () => {
      const c = await caches.open(API_CACHE);
      try { const res = await fetch(req); if (res.ok) c.put(req.url.split('&_=')[0], res.clone()); return res; }
      catch { return (await c.match(req.url.split('&_=')[0])) || new Response('{}', { headers: { 'content-type': 'application/json' } }); }
    })());
    return;
  }

  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('/api/')) return; // sincronização sempre pela rede

  // Navegação: devolve o app guardado, atualiza em segundo plano
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const c = await caches.open(CORE_CACHE);
      const cached = await c.match('./index.html') || await c.match('./');
      const net = fetch(req).then(r => { if (r.ok) c.put('./index.html', r.clone()); return r; }).catch(() => null);
      return cached || (await net) || new Response('Offline', { status: 503 });
    })());
    return;
  }

  // Demais arquivos do app: cache primeiro
  e.respondWith((async () => {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok && url.pathname.includes('/img/')) (await caches.open(IMG_CACHE)).put(req, res.clone());
      return res;
    } catch { return new Response('', { status: 504 }); }
  })());
});

// Notificações (extra): tocar abre o app
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(list => list[0] ? list[0].focus() : self.clients.openWindow('./index.html#hoje')));
});
