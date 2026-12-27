// Photo authors and licences. Keep these with the photos: most licences require the credit.
const CREDITS = {
 "market": {
  "title": "huaqiangbei",
  "by": "pixelsandme",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0/",
  "src": "https://www.flickr.com/photos/66415451@N00/4582333366"
 },
 "market-inside": {
  "title": "huaqiangbei",
  "by": "pixelsandme",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0/",
  "src": "https://www.flickr.com/photos/66415451@N00/4581648935"
 },
 "seeed": {
  "title": "Visit to Seeed Studio",
  "by": "maltman23",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0/",
  "src": "https://www.flickr.com/photos/67734410@N00/10642080446"
 },
 "adafruit": {
  "title": "My desk at Adafruit",
  "by": "Bekathwia",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0/",
  "src": "https://www.flickr.com/photos/23243094@N00/8803202099"
 },
 "panel": {
  "title": "DO NOT overback PCBs!",
  "by": "Solarbotics",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0/",
  "src": "https://www.flickr.com/photos/46265243@N00/5230530210"
 },
 "cern": {
  "title": "CERN's control room",
  "by": "Robert Scoble",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0/",
  "src": "https://www.flickr.com/photos/35034363287@N01/2255533031"
 },
 "wafer": {
  "title": "Silicon Wafer",
  "by": "naotakem",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0/",
  "src": "https://www.flickr.com/photos/12832970@N00/148029403"
 },
 "printer": {
  "title": "3D Printer Ultimaker",
  "by": "Gastev",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0/",
  "src": "https://www.flickr.com/photos/12148520@N00/9319065887"
 },
 "bench": {
  "title": "Soldering bench",
  "by": "oskay",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0/",
  "src": "https://www.flickr.com/photos/17425845@N00/4439774205"
 },
 "smt-line": {
  "title": "Inspektor India QC memeriksa komponen SMD adalah betul.png",
  "by": "Encik Tekateki",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Inspektor_India_QC_memeriksa_komponen_SMD_adalah_betul.png"
 },
 "reflow": {
  "title": "Reflow oven.jpg",
  "by": "Nelatan",
  "lic": "CC BY-SA 3.0",
  "licurl": "http://creativecommons.org/licenses/by-sa/3.0/",
  "src": "https://commons.wikimedia.org/wiki/File:Reflow_oven.jpg"
 },
 "smartplug": {
  "title": "WLAN-Funk-Stecker in Steckdose.jpg",
  "by": "Markus Bärlocher",
  "lic": "CC0",
  "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "src": "https://commons.wikimedia.org/wiki/File:WLAN-Funk-Stecker_in_Steckdose.jpg"
 },
 "workshop": {
  "title": "\"I Can Solder\" Badge Workshop at HOPE 16, New York City (2025).jpg",
  "by": "Mitch Altman",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "src": "https://commons.wikimedia.org/wiki/File:%22I_Can_Solder%22_Badge_Workshop_at_HOPE_16,_New_York_City_(2025).jpg"
 },
 "caliper": {
  "title": "2020 Suwmiarka cyfrowa.jpg",
  "by": "Jacek Halicki",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "src": "https://commons.wikimedia.org/wiki/File:2020_Suwmiarka_cyfrowa.jpg"
 },
 "ws2812": {
  "title": "WS2812Closeup1.jpg",
  "by": "Daniele Napolitano",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "src": "https://commons.wikimedia.org/wiki/File:WS2812Closeup1.jpg"
 },
 "ws2812-lit": {
  "title": "WS2812Closeup2.jpg",
  "by": "Daniele Napolitano",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "src": "https://commons.wikimedia.org/wiki/File:WS2812Closeup2.jpg"
 },
 "breadboard": {
  "title": "400 points breadboard.jpg",
  "by": "oomlout",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0",
  "src": "https://commons.wikimedia.org/wiki/File:400_points_breadboard.jpg"
 },
 "inductor": {
  "title": "Controller board (14837601847).jpg",
  "by": "marsupium photography",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0",
  "src": "https://commons.wikimedia.org/wiki/File:Controller_board_(14837601847).jpg"
 },
 "multimeter": {
  "title": "21N287 01.png",
  "by": "Hikari Ferramentas (HK Ferramentas Importação e Exportação Ltda.)",
  "lic": "CC BY 4.0",
  "licurl": "https://creativecommons.org/licenses/by/4.0",
  "src": "https://commons.wikimedia.org/wiki/File:21N287_01.png"
 },
 "traces": {
  "title": "124.365 Electric Red.jpg",
  "by": "Reilly Butler",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0",
  "src": "https://commons.wikimedia.org/wiki/File:124.365_Electric_Red.jpg"
 },
 "coffee": {
  "title": "2023-06-28 10-38-51OnePlusNo IMG20230628103851 DxO - Flickr - miguel.discart.jpg",
  "by": "Miguel Discart from Bruxelles, Belgique",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0",
  "src": "https://commons.wikimedia.org/wiki/File:2023-06-28_10-38-51OnePlusNo_IMG20230628103851_DxO_-_Flickr_-_miguel.discart.jpg"
 },
 "coffee-2": {
  "title": "003Ab. Coffee cup.jpg",
  "by": "GAlexandrova",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "src": "https://commons.wikimedia.org/wiki/File:003Ab._Coffee_cup.jpg"
 },
 "handsolder": {
  "title": "8 Śląski Festiwal Nauki, MCK, Katowice,, 09.12.2024, 1234.jpg",
  "by": "Krzysztof Popławski",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "src": "https://commons.wikimedia.org/wiki/File:8_%C5%9Al%C4%85ski_Festiwal_Nauki,_MCK,_Katowice,,_09.12.2024,_1234.jpg"
 },
 "usb-serial": {
  "title": "Blog-esp32-uart-setup.jpg",
  "by": "Aaayz",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Blog-esp32-uart-setup.jpg"
 },
 "etched": {
  "title": "Hand Etched PCB.png",
  "by": "Tpdwkouaa",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Hand_Etched_PCB.png"
 },
 "capacitor": {
  "title": "100,000pf Ceramic capacitor.jpg",
  "by": "Suyash Dwivedi",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "src": "https://commons.wikimedia.org/wiki/File:100,000pf_Ceramic_capacitor.jpg"
 },
 "jumpers": {
  "title": "A few Jumper Wires.jpg",
  "by": "oomlout",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0",
  "src": "https://commons.wikimedia.org/wiki/File:A_few_Jumper_Wires.jpg"
 }
};
