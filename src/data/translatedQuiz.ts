import { bank } from "../game/lesson";
import type { Language } from "../store/locale";

const enQuestions = [
  "A piece of batik cloth has 6 red stripes and 4 brown stripes. What is the simplest ratio of red to brown stripes?",
  "Two ribbons measure 30 cm and 1.5 m. What is the simplest ratio of the first length to the second?",
  "A class has 18 girls and 12 boys. What is the ratio of girls to all students?",
  "What is the ratio of 1 hour to 20 minutes?",
  "Which ratio is equivalent to 15 : 25?",
  "3 gunungan require 18 rengginang. How many rengginang are needed for 8 gunungan?",
  "4 portions of gudeg require 1 kg of young jackfruit. How much is needed for 10 portions?",
  "5 m of batik cloth costs Rp250,000. How much does 8 m of the same cloth cost?",
  "A horse-drawn carriage travels 9 km in 45 minutes at a constant speed. How long will 27 km take?",
  "In a direct-proportion table, 3 corresponds to 21. What does 5 correspond to?",
  "At a scale of 1 : 50,000, a map distance is 9 cm. What is the real distance?",
  "A real distance of 3 km is drawn as 12 cm on a map. What is the map scale?",
  "At a scale of 1 : 25,000, the real distance is 5 km. What is the map distance?",
  "A scale model of a palace hall has a scale of 1 : 200 and a width of 15 cm. What is the real width?",
  "Map A uses a scale of 1 : 25,000 and map B uses 1 : 50,000. The same route is 10 cm on map A. How long is it on map B?",
  "Simplify the ratio 14 : 35.",
  "3 portions of jadah require 450 g of sticky rice. How many grams are needed for 7 portions?",
  "At a scale of 1 : 20,000, the real distance is 3 km. What is the map distance in cm?",
  "A real distance of 800 m is drawn as 4 cm on a map. Complete the scale 1 : ____.",
  "A model uses a scale of 1 : 100. A pole is 7.5 m tall in real life. How tall is the model in cm?",
  "On a map at 1 : 50,000, the Tugu-to-Palace distance is 4 cm and the Palace-to-Panggung Krapyak distance is 5 cm. (a) What is the real distance from Tugu to Panggung Krapyak via the Palace in km? (b) How many cm is that route on a map at 1 : 100,000?",
  "A Grebeg committee makes 5 gunungan using 30 rengginang and 20 bundles of long beans. How many rengginang and bundles of long beans are needed for 8 gunungan? Show your steps.",
];
const enExplanations = [
  "Divide both parts of 6 : 4 by 2 to get 3 : 2.", "1.5 m = 150 cm. Divide 30 : 150 by 30 to get 1 : 5.",
  "There are 18 + 12 = 30 students. Divide 18 : 30 by 6 to get 3 : 5.", "1 hour = 60 minutes. 60 : 20 = 3 : 1.",
  "Divide 15 : 25 by 5 to get 3 : 5.", "18 ÷ 3 = 6 per gunungan. 6 × 8 = 48.",
  "1 kg ÷ 4 = 0.25 kg per portion. 0.25 × 10 = 2.5 kg.", "Rp250,000 ÷ 5 = Rp50,000 per metre. Rp50,000 × 8 = Rp400,000.",
  "45 ÷ 9 = 5 minutes per km. 5 × 27 = 135 minutes.", "21 ÷ 3 = 7. Then 7 × 5 = 35.",
  "9 × 50,000 = 450,000 cm = 4.5 km.", "3 km = 300,000 cm. 300,000 ÷ 12 = 25,000, so the scale is 1 : 25,000.",
  "5 km = 500,000 cm. 500,000 ÷ 25,000 = 20 cm.", "15 × 200 = 3,000 cm = 30 m.",
  "The real distance is 10 × 25,000 = 250,000 cm. On map B: 250,000 ÷ 50,000 = 5 cm.",
  "Divide 14 : 35 by 7 to get 2 : 5.", "450 ÷ 3 = 150 g per portion. 150 × 7 = 1,050 g.",
  "3 km = 300,000 cm. 300,000 ÷ 20,000 = 15 cm.", "800 m = 80,000 cm. 80,000 ÷ 4 = 20,000; the scale is 1 : 20,000.",
  "7.5 m = 750 cm. 750 ÷ 100 = 7.5 cm.",
  "(a) The total map distance is 4 + 5 = 9 cm. Real distance: 9 × 50,000 = 450,000 cm = 4.5 km. (b) 450,000 ÷ 100,000 = 4.5 cm.",
  "For one gunungan: 30 ÷ 5 = 6 rengginang and 20 ÷ 5 = 4 bundles. For eight: 6 × 8 = 48 rengginang and 4 × 8 = 32 bundles.",
];
const jvQuestions = [
  "Saklembar kain batik ana 6 garis abang lan 4 garis coklat. Rasio paling sederhana abang marang coklat pira?",
  "Dawa pita 30 cm lan 1,5 m. Rasio paling sederhana dawa kapisan marang kapindho pira?",
  "Ing kelas ana 18 murid putri lan 12 murid kakung. Rasio murid putri marang kabeh murid pira?",
  "Rasio 1 jam marang 20 menit pira?", "Rasio endi sing senilai karo 15 : 25?",
  "3 gunungan mbutuhake 18 rengginang. Kanggo 8 gunungan mbutuhake pira rengginang?",
  "4 porsi gudeg mbutuhake 1 kg nangka enom. Kanggo 10 porsi mbutuhake pira?",
  "5 m kain batik regane Rp250.000. Rega 8 m kain sing padha pira?",
  "Delman mlaku 9 km sajrone 45 menit kanthi kacepetan tetep. Kanggo 27 km butuh wektu pira?",
  "Ing tabel senilai, 3 dadi 21. Banjur 5 dadi pira?",
  "Skala 1 : 50.000, jarak ing peta 9 cm. Jarak satemene pira?",
  "Jarak satemene 3 km digambar 12 cm ing peta. Skalane pira?",
  "Skala 1 : 25.000, jarak satemene 5 km. Jarak ing peta pira?",
  "Maket bangsal skala 1 : 200 ambane 15 cm. Ambane bangsal satemene pira?",
  "Peta A skala 1 : 25.000, peta B skala 1 : 50.000. Jarak sing padha ing peta A 10 cm. Ing peta B pira?",
  "Sederhanakna rasio 14 : 35.",
  "3 porsi jadah mbutuhake 450 g ketan. Kanggo 7 porsi mbutuhake pira gram?",
  "Skala 1 : 20.000, jarak satemene 3 km. Jarak ing peta pira cm?",
  "Jarak satemene 800 m digambar 4 cm ing peta. Skalane 1 : pira?",
  "Maket skala 1 : 100. Dhuwure cagak satemene 7,5 m. Dhuwure ing maket pira cm?",
  "Ing peta skala 1 : 50.000, jarak Tugu menyang Kraton 4 cm lan Kraton menyang Panggung Krapyak 5 cm. (a) Jarak satemene Tugu menyang Panggung Krapyak liwat Kraton pira km? (b) Yen digambar ing peta skala 1 : 100.000, dawane pira cm?",
  "Panitia Grebeg nggawe 5 gunungan nganggo 30 rengginang lan 20 iket kacang dawa. Kanggo 8 gunungan mbutuhake pira rengginang lan iket kacang dawa? Tulisen langkahmu.",
];
const jvExplanations = [
  "6 : 4 dibagi 2 dadi 3 : 2.", "1,5 m = 150 cm. 30 : 150 dibagi 30 dadi 1 : 5.",
  "Kabeh murid 18 + 12 = 30. 18 : 30 dibagi 6 dadi 3 : 5.", "1 jam = 60 menit. 60 : 20 = 3 : 1.",
  "15 : 25 dibagi 5 dadi 3 : 5.", "18 : 3 = 6 saben gunungan. 6 × 8 = 48.",
  "1 kg : 4 = 0,25 kg saben porsi. 0,25 × 10 = 2,5 kg.", "Rp250.000 : 5 = Rp50.000 saben meter. Rp50.000 × 8 = Rp400.000.",
  "45 : 9 = 5 menit saben km. 5 × 27 = 135 menit.", "21 : 3 = 7. 7 × 5 = 35.",
  "9 × 50.000 = 450.000 cm = 4,5 km.", "3 km = 300.000 cm. 300.000 : 12 = 25.000, dadi skala 1 : 25.000.",
  "5 km = 500.000 cm. 500.000 : 25.000 = 20 cm.", "15 × 200 = 3.000 cm = 30 m.",
  "Jarak satemene 10 × 25.000 = 250.000 cm. Ing peta B: 250.000 : 50.000 = 5 cm.",
  "14 : 35 dibagi 7 dadi 2 : 5.", "450 : 3 = 150 g saben porsi. 150 × 7 = 1.050 g.",
  "3 km = 300.000 cm. 300.000 : 20.000 = 15 cm.", "800 m = 80.000 cm. 80.000 : 4 = 20.000, skala 1 : 20.000.",
  "7,5 m = 750 cm. 750 : 100 = 7,5 cm.",
  "(a) Jarak ing peta 4 + 5 = 9 cm. Jarak satemene 9 × 50.000 = 450.000 cm = 4,5 km. (b) 450.000 : 100.000 = 4,5 cm.",
  "Siji gunungan: 30 : 5 = 6 rengginang lan 20 : 5 = 4 iket. Wolung gunungan: 6 × 8 = 48 rengginang lan 4 × 8 = 32 iket.",
];
export function localizedQuestion(i: number, language: Language) {
  const original = bank[i];
  if (language === "id") return { q: original.q, explain: original.explain };
  return { q: (language === "en" ? enQuestions : jvQuestions)[i], explain: (language === "en" ? enExplanations : jvExplanations)[i] };
}
export function localizedOption(value: string, language: Language) {
  if (language !== "en") return value;
  return value.replace(/menit/g, "minutes").replace(/\.(?=\d{3}\b)/g, "§").replace(/,(?=\d{1,2}\b)/g, ".").replace(/§/g, ",");
}
