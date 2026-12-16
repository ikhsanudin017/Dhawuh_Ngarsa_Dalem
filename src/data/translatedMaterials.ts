import { MATERIAL_CARDS, SUMMARY_POINTS, COMMON_MISTAKES, GLOSSARY_ITEMS, DISCLAIMER_NOTE } from "./materials";
import { cards } from "../game/lesson";
import type { Language } from "../store/locale";
import { tr } from "../i18n";

const enLessons: string[][] = [
  ["An imaginary straight line runs through Yogyakarta from Panggung Krapyak in the south, past the Palace, to Tugu in the north. It is called the Philosophical Axis. A city plan like this can be drawn on a small map; mathematics helps us find real distances.", "In Dhawuh Ngarsa Dalem, you begin as a palace apprentice and work your way up to Palace Mapmaker. Golong Gilig was the original name of Tugu Yogyakarta.", "The four ranks are Palace Apprentice (ratios), Careful Palace Attendant (direct proportion), Junior Mapmaker (scale), and Palace Mapmaker (final challenge)."],
  ["A ratio compares two quantities. Write it with a colon (a : b) or as a fraction (a/b).", "For example, a parang batik cloth has 3 red stripes and 5 brown stripes. The ratio of red to brown is 3 : 5. Order matters: brown to red is 5 : 3.", "To simplify a ratio, divide both numbers by the same number. Dividing 8 : 12 by 4 gives 2 : 3.", "If units differ, convert them first. Compare 40 cm with 2 m by changing 2 m to 200 cm: 40 : 200 = 1 : 5."],
  ["Two quantities are directly proportional when an increase or decrease in one causes the other to change at a constant ratio.", "At Grebeg, 2 gunungan require 12 rengginang.", "Find the amount for one: 12 ÷ 2 = 6 rengginang per gunungan. For 5 gunungan: 6 × 5 = 30 rengginang."],
  ["A scale compares a distance on a map with the corresponding real distance.", "A scale of 1 : 50,000 means 1 cm on the map represents 50,000 cm in reality. That is 500 m or 0.5 km.", "Always read a map scale in this order: map distance : real distance."],
  ["Formula: real distance = map distance × scale denominator.", "For example, Tugu and the Palace are 4 cm apart on a map at a scale of 1 : 50,000.", "First multiply: 4 × 50,000 = 200,000 cm.", "Then convert: 200,000 cm = 2,000 m = 2 km.", "To convert units, divide cm by 100 for metres and metres by 1,000 for kilometres; divide cm by 100,000 for kilometres."],
  ["To find map distance, divide the real distance in cm by the scale denominator.", "For example, 2 km at a scale of 1 : 25,000: 2 km = 200,000 cm. Map distance = 200,000 ÷ 25,000 = 8 cm.", "To find the scale, compare map distance with real distance, both in cm.", "For example, 3 km is drawn as 6 cm. Convert 3 km to 300,000 cm. The scale is 6 : 300,000 = 1 : 50,000."],
  ["Scales are also used for building models and floor plans. At a scale of 1 : 100, 1 cm on a model represents 100 cm (1 m) in reality.", "For example, a pendopo model is 30 cm wide. Its real width is 30 × 100 = 3,000 cm = 30 m.", "When comparing maps, a smaller scale denominator makes the drawing larger and more detailed. Thus, 1 : 25,000 is more detailed than 1 : 50,000."],
];
const jvLessons: string[][] = [
  ["Ing Yogyakarta ana garis lurus bayangan saka Panggung Krapyak ing kidul, ngliwati Kraton, tekan Tugu ing lor. Garis iki diarani Sumbu Filosofi. Tata kutha iki bisa digambar cilik ing peta lan jarak satemene bisa diitung nganggo matematika.", "Ing Dhawuh Ngarsa Dalem, kowe miwiti dadi Abdi Dalem Magang lan bisa munggah pangkat nganti dadi Juru Peta Kraton. Golong Gilig iku jeneng lawase Tugu Yogyakarta.", "Pangkate yaiku Abdi Dalem Magang (rasio), Abdi Dalem Teliti (perbandingan senilai), Juru Peta Muda (skala), lan Juru Peta Kraton (tantangan pungkasan)."],
  ["Rasio yaiku cara mbandhingake rong besaran. Rasio ditulis nganggo titik loro (a : b) utawa pecahan (a/b).", "Tuladhane, kain batik parang ana 3 garis abang lan 5 garis coklat. Rasio abang marang coklat yaiku 3 : 5. Urutane penting: coklat marang abang yaiku 5 : 3.", "Kanggo nyederhanakake rasio, bagi angka loro nganggo angka sing padha. 8 : 12 dibagi 4 dadi 2 : 3.", "Yen satuane beda, samakna dhisik. 40 cm dibandhingake karo 2 m, tegese 40 cm : 200 cm = 1 : 5."],
  ["Rong besaran diarani senilai yen siji mundhak utawa mudhun lan liyane uga owah kanthi perbandingan tetep.", "Ing Grebeg, 2 gunungan mbutuhake 12 rengginang.", "Goleka nilai siji gunungan: 12 : 2 = 6 rengginang. Kanggo 5 gunungan: 6 × 5 = 30 rengginang."],
  ["Skala yaiku perbandingan jarak ing peta karo jarak satemene.", "Skala 1 : 50.000 tegese 1 cm ing peta makili 50.000 cm satemene, padha karo 500 m utawa 0,5 km.", "Urutan maca skala: jarak ing peta : jarak satemene."],
  ["Rumus: jarak satemene = jarak ing peta × angka mburi skala.", "Tuladhane, jarak Tugu menyang Kraton ing peta 4 cm kanthi skala 1 : 50.000.", "Kaping pisan, kalikna: 4 × 50.000 = 200.000 cm.", "Banjur ganti satuan: 200.000 cm = 2.000 m = 2 km.", "Kanggo ngganti cm dadi m, bagi 100; m dadi km, bagi 1.000; cm dadi km, bagi 100.000."],
  ["Kanggo nggoleki jarak ing peta, bagi jarak satemene (ing cm) nganggo angka mburi skala.", "Tuladhane, 2 km kanthi skala 1 : 25.000. 2 km = 200.000 cm. Jarak peta = 200.000 : 25.000 = 8 cm.", "Kanggo nggoleki skala, bandhingna jarak peta karo jarak satemene, loro-lorone ing cm.", "Tuladhane, 3 km digambar 6 cm. 3 km = 300.000 cm. Skala = 6 : 300.000 = 1 : 50.000."],
  ["Skala uga kanggo maket bangunan lan denah. Skala 1 : 100 tegese 1 cm ing maket padha karo 100 cm (1 m) satemene.", "Tuladhane, amba maket pendapa 30 cm. Amba satemene = 30 × 100 = 3.000 cm = 30 m.", "Yen angka mburi skala luwih cilik, gambar luwih gedhe lan rinci. Peta 1 : 25.000 luwih rinci tinimbang 1 : 50.000."],
];
const enSummary = ["A ratio compares two quantities; convert them to the same units before simplifying.", "For direct proportion, find the value of one unit, then multiply by the requested quantity.", "Scale = map distance : real distance, with both distances in cm.", "Real distance = map distance × scale denominator. Map distance = real distance in cm ÷ scale denominator.", "Always check the requested final unit (cm, m, or km)."];
const jvSummary = ["Rasio mbandhingake rong besaran; samakna satuane sadurunge disederhanakake.", "Kanggo perbandingan senilai, goleka nilai siji satuan, banjur kalikna karo jumlah sing ditakokake.", "Skala = jarak ing peta : jarak satemene, loro-lorone ing cm.", "Jarak satemene = jarak peta × angka mburi skala. Jarak peta = jarak satemene (cm) : angka mburi skala.", "Priksanen satuan pungkasan sing dijaluk (cm, m, utawa km)."];
const enMistakes = ["Forgetting to convert to the same units before making or simplifying a ratio.", "Reversing the order of quantities in a ratio.", "Forgetting to convert cm to m (÷ 100) or km (÷ 100,000) after using a scale.", "Thinking 1 : 50,000 means 1 cm represents 50,000 m; it actually represents 50,000 cm."];
const jvMistakes = ["Lali nyamakake satuan sadurunge nggawe utawa nyederhanakake rasio.", "Kuwalik urutan rasio; besaran sing ditakokake dhisik kudu ana ing ngarep.", "Lali ngganti cm dadi m (: 100) utawa km (: 100.000) sawise nggunakake skala.", "Ngira skala 1 : 50.000 tegese 1 cm = 50.000 m; sing bener 50.000 cm."];
const enGlossary = [
  ["Ratio", "A comparison of two quantities, written a : b or a/b."],
  ["Direct proportion", "Two quantities increasing or decreasing at a constant ratio."],
  ["Scale", "A comparison of map distance and real distance."],
  ["Real distance", "The actual distance, usually measured in metres or kilometres."],
  ["Scale model", "A small copy of a building made to scale."],
  ["Philosophical Axis", "An imaginary straight line connecting Panggung Krapyak, Yogyakarta Palace, and Tugu Yogyakarta."],
  ["Gunungan", "A ceremonial arrangement of crops and snacks at the palace Grebeg festival."],
  ["Abdi dalem", "A cultural attendant serving at Yogyakarta Palace."],
];
const jvGlossary = [
  ["Rasio", "Perbandingan rong besaran, ditulis a : b utawa a/b."],
  ["Perbandingan senilai", "Rong besaran sing owah kanthi perbandingan tetep."],
  ["Skala", "Perbandingan jarak ing peta karo jarak satemene."],
  ["Jarak satemene", "Jarak nyata ing lapangan, biasane ing m utawa km."],
  ["Maket", "Tiruan bangunan ukuran cilik sing digawe miturut skala."],
  ["Sumbu Filosofi", "Garis lurus bayangan saka Panggung Krapyak, Kraton Yogyakarta, tekan Tugu Yogyakarta."],
  ["Gunungan", "Tumpukan asil bumi lan panganan ing upacara Grebeg Kraton Yogyakarta."],
  ["Abdi dalem", "Wong sing ngabdi lan njaga kabudayan ing Kraton Yogyakarta."],
];
export function localizedMaterial(i: number, language: Language) {
  const card = MATERIAL_CARDS[i];
  if (language === "id") return { ...card, title: cards[i].title, paragraphs: cards[i].text };
  return {
    ...card,
    title: tr(cards[i].title, language),
    levelLabel: tr(card.levelLabel ?? "", language),
    paragraphs: (language === "en" ? enLessons : jvLessons)[i],
    formulaBox: undefined,
    highlights: undefined,
    table: i === 2 ? { headers: [language === "en" ? "Gunungan" : "Gunungan", "1", "2", "4", "5"], rows: [[language === "en" ? "Rengginang" : "Rengginang", "6", "12", "24", "30"]] } : undefined,
  };
}
export function localizedSummary(language: Language) { return language === "id" ? SUMMARY_POINTS : language === "en" ? enSummary : jvSummary; }
export function localizedMistakes(language: Language) { return language === "id" ? COMMON_MISTAKES : language === "en" ? enMistakes : jvMistakes; }
export function localizedGlossary(language: Language) { return language === "id" ? GLOSSARY_ITEMS : (language === "en" ? enGlossary : jvGlossary).map(([term, definition]) => ({ term, definition })); }
export function localizedDisclaimer(language: Language) {
  if (language === "id") return DISCLAIMER_NOTE;
  return language === "en" ? "Note: All distances and measurements in this game are rounded examples for Grade 6 mathematics learning (Phase C, Merdeka Curriculum), not official measurements." : "Cathetan: Kabeh angka jarak lan ukuran ing dolanan iki mung tuladha sing dibuletake kanggo sinau Matematika Kelas VI (Fase C, Kurikulum Merdeka), dudu ukuran resmi.";
}
