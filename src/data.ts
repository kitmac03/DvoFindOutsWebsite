import type { Place } from './types';
import oobCafe from './assets/oobCafe.jfif';
import prelayaCafe from './assets/cafe-prelaya.jfif';
import headspaceCafe from './assets/headspace.jfif';
import curbside from './assets/curbside.jfif';
import bloomCoffee from './assets/bloom.jfif';
import matcha from './assets/&matcha.jfif';
import goodOne from './assets/good-one.jfif';
import steepKohi from './assets/steep.jfif';
import hyggeCafe from './assets/hygge.jfif';
import lausCafe from './assets/laus.jfif';
import JhGarden from './assets/JH-Garden.jfif';
import kantoTorres from './assets/torres.jfif';
import gardenByTheBay from './assets/gardenbay.jfif';
import kitchen495 from './assets/kitchen.jfif';
import christianitea from './assets/christianitea.jfif';
import crazyBite from './assets/crazybite.jfif';
import tola from './assets/tola.jfif';
import keepsakes from './assets/keepsakes.jfif';
import rooftop from './assets/rooftop.jfif';
import pixelDinner from './assets/pixel-dinner.jfif';
import bmac from './assets/bmac.jfif';
import tacoDash from './assets/taco-dash.jfif';
import jgaa from './assets/jgaa.jfif';
import delicakes from './assets/delicakes.jfif';
import huckleberry from './assets/huckleberry.jfif';
import fourthStreetCafe from './assets/fourthStreetCafe.jfif';
import Ureshi from './assets/Ureshi.jfif';
import BlankSpace from './assets/BlankSpace.jfif';
import ALittleLately from './assets/ALittleLately.jfif';
import Koncrete from './assets/Koncrete.jfif';
import KntoCinco from './assets/KntoCinco.jfif';
import MandatoryMatcha from './assets/MandatoryMatcha.jfif';
import CafeRacer from './assets/CafeRacer.jfif';
import Hortus from './assets/Hortus.jfif';
import Kanii from './assets/Kanii.jfif';
import ThirdSpace from './assets/ThirdSpace.jfif';
import ManuCafe from './assets/ManuCafe.jfif';
import WuCafe from './assets/WuCafe.jfif';
import GingerCafe from './assets/GingerCafe.jfif';
import ResetCafe from './assets/ResetCafe.jfif';
import CoffeeMaybe from './assets/CoffeeMaybe.jfif';
import Alkemi from './assets/Alkemi.jfif';
import KisomAtelier from './assets/KisomAtelier.jfif';
import KinnAndFriends from './assets/KinnAndFriends.jfif';
import Mylk from './assets/Mylk.jfif';
import ThirdyThird from './assets/ThirdyThird.jfif';
import POC from './assets/POC.jfif';
import OLO from './assets/OLO.jfif';
import AokiMatcha from './assets/AokiMatcha.jfif';
import WhiskDavaoMatcha from './assets/WhiskDavaoMatcha.jfif';
import SigCafe from './assets/SigCafe.jfif';

export const PLACES: Place[] = [

  {
    id: 'oob-cafe',
    name: 'Out of Boredom',
    category: 'matcha',
    budget: '250-300',
    hours: '11:00 AM – 9:00 PM',
    description: 'A Japanese-inspired coffee and matcha spot in Doña Vicenta, suited for relaxed drinks and casual café visits.',
    address: 'Out of boredom, Door 3, 2nd Floor, JTL Plaza Bldg, Doña Vicenta Dr, Doña Vicenta, Davao City, 8000 Davao del Sur',
    image: oobCafe,
    editorsPick: true,
  },
  {
    id: 'hygge-cafe',
    name: 'Hygge Café',
    category: 'coffee',
    budget: '150-200',
    hours: '8:00 AM – 12:00 AM',
    description: 'A cozy Davao coffee shop known for coffee drinks and a relaxed atmosphere, with a late-night schedule that suits casual meetups and coffee runs.',
    image: hyggeCafe,
    editorsPick: true,
     branches: [
    {
      name: 'Juna Branch',
      address: 'Hygge Juna Avenue, Matina (beside Lispher Inn), Davao City',
      hours: '24/7',
    },
    {
      name: 'Juan Luna Branch',
      address: 'Hygge Juan Luna St. corner Juan dela Cruz St., Davao City',
      hours: '24/7',
    },
    {
      name: 'Jacinto Branch',
      address: 'Hygge Emilio Jacinto St., Poblacion District (beside Kisom Atelier), Davao City',
      hours: '8:00 AM – 1:00 AM',
    },
  ],
  },
  
  {
    id: 'JH-Garden',
    name: 'JH Garden Matina',
    category: 'food',
    budget: '300plus',
    hours: '24 Hours',
    description: 'A garden-style restaurant and café with a nature-filled setting, known for Filipino and comfort-food dishes and a relaxed atmosphere.',
    address: 'JH Garden, 114, Morales Compound, Talomo, Davao City, 8000 Davao del Sur',
    image: JhGarden,
  },
  {
    id: '&-matcha',
    name: '&matcha',
    category: 'matcha',
    budget: '250-300',
    hours: '12:00 PM – 7:00 PM',
    description: "Davao's most intentional matcha bar. Every drink is a slow ceremony — choose your origin, your milk, your mood. Worth every peso.",
    image: matcha,

    branches: [
    {
      name: 'Cabaguio Branch',
      address: '2nd Floor, Don Dionisio Complex, J.P. Cabaguio Ave., Agdao, Davao City',
      hours: '12:00 PM – 7:00 PM',
    },
    {
      name: 'Three Yards Branch',
      address: 'Three Yards, Casiana V.A. St., Juna Subdivision, Matina, Davao City',
      hours: '12:00 PM – 7:00 PM',
    },
    {
      name: 'Paragon Mall Branch',
      address: 'Retail 17, Ground floor, The Paragon Lifestyle Mall, Gen. Douglas MacArthur Hwy, Matina, Davao City, Davao City',
      hours: '8:00 AM – 10:00 PM',
    },
  ],

  },
  {
    id: 'headspace-cafe',
    name: 'HeadSpace Café',
    category: 'coffee',
    budget: '250-300',
    hours: '7:00 AM – 11:00 PM',
    description: 'A café in Poblacion that offers coffee and a comfortable space for studying, working, or meeting friends.',
    image: headspaceCafe,

     branches: [
    {
      name: 'Dela Cruz Branch',
      address: 'Headspace Café, J. Dela Cruz St, Barangay 29-C, Poblacion District, Davao City',
      hours: '8:00 AM – 12:00 AM',
    },
    {
      name: 'Bajada Branch',
      address: 'Headspace Café, J.P Laurel Ave, Bajada, Davao City',
      hours: '8:00 AM – 12:00 AM',
    },
  ],
    
  },
  {
    id: 'garden-by-the-bay',
    name: 'Garden by the Bay',
    category: 'food',
    budget: '500plus',
    hours: '8:00 AM – 6:00 PM',
    description: 'Sandwiches built with local ingredients and homemade spreads. The tuna melt on sourdough is the best ₱130 you\'ll spend in Davao.',
    address: 'Garden by the Bay,Maryknoll Dr, Lanang, Davao City, 8000 Davao del Sur',
    image: gardenByTheBay,
  },
  {
    id: 'curbside-cafe',
    name: 'Curbside Café',
    category: 'coffee',
    budget: '250-300',
    hours: '8:00 AM – 10:00 PM',
    description: 'A specialty coffee shop in Paseo Uno with a relaxed café atmosphere and a focus on coffee and casual visits.',
    image: curbside,

     branches: [
    {
      name: 'Marfori Branch',
      address: 'Curbside Café, Paseo Uno, Ruby St., Marfori Heights, Davao City',
      hours: '7:00 AM – 8:00 PM',
    },
    {
      name: 'North Branch',
      address: 'Curbside Café, Plainview Drive, Barangay Wilfredo Aquino (near Robinsons Cybergate), Davao City',
      hours: '7:00 AM – 8:00 PM',
    },
  ],
  
  },
  {
    id: 'the-bloom-coffee',
    name: 'The Bloom Coffee',
    category: 'coffee',
    budget: '250-300',
    hours: '7:00 AM – 9:00 PM',
    description: 'A coffee shop and startup space in Ecoland that combines coffee with a workspace-friendly environment and 24-hour access.',
    image: bloomCoffee,

  branches: [
    {
      name: 'The bloom coffee & Start-Up Space Ecoland Branch',
      address: 'The Bloom Coffee, Corner Walnut Street and Ecoland Drive, Ecoland Phase 7, Davao City (directly across from Verdon Parc Condo and the Indonesian Consulate)',
      hours: '24 Hours',
    },
    {
      name: 'The bloom Specialty Ecoland Branch',
      address: 'The Bloom Coffee, Ground Floor, RL Building, Ecoland Drive, Davao City',
      hours: '6:00 AM – 12:00 AM',
    },
  ],

  },
  {
    id: '495-kitchen',
    name: '495 Kitchen',
    category: 'food',
    budget: '250-300',
    hours: '11:00 AM – 9:00 PM',
    description: 'A restaurant in General Luna known for a creative menu and a casual dining atmosphere suited for meals with friends or dates.',
    image: kitchen495,

     branches: [
    {
      name: 'Mt. Apo / General Luna Branch',
      address: '495 General Luna Extension, Brgy. Malvar 7-A (near Davao Doctors College and AMA University, just off Mt. Apo St.), Davao City',
      hours: 'Monday to Saturday, 11:30 AM – 10:00 PM (Kitchen) / Cafe operations typically from 3:00 PM – 10:00 PM',
    },
    {
      name: 'Roxas Branch',
      address: 'The Roxas Food Trucks by Alsons Dev along Roxas Avenue., Davao City',
      hours: '4:00 PM – 12:00 AM',
    },
    {
      name: 'Matina Branch',
      address: '495 Kitchen, Calachuchi corner Acacia St., Juna Subdivision (right beside Ateneo de Davao University Matina Campus), Davao City',
      hours: '11:30 AM – 10:00 PM',
    },
  ],
  },
  {
    id: 'the-good-one',
    name: 'The Good One',
    category: 'matcha',
    budget: '250-300',
    hours: '8:00 AM – 8:00 PM',
    description: 'A café in Doña Vicenta serving coffee and café treats in a relaxed neighborhood setting.',
    image: goodOne,

      branches: [
    {
      name: 'Torres Branch',
      address: 'The Good One, Sputnik St., Doña Vicenta Village, Torres area, Davao City',
      hours: '12:00 PM – 11:00 PM',
    },
    {
      name: 'SM Ecoland Branch',
      address: 'The Good One, 2nd Level, SM City Davao Mall Expansion (New building), Davao City',
      hours: '10:00 AM – 9:00 PM',
    },
  ],
  
  },
  
  {
    id: 'laus-cafe',
    name: 'Laus Cafe',
    category: 'coffee',
    budget: '250-300',
    hours: '6:00 AM – 6:00 PM',
    description: 'A café and event-friendly spot in Doña Vicenta offering a relaxed setting for coffee, casual meals, and gatherings.',
    image: lausCafe,
  
      branches: [
    {
      name: 'Doña Vicenta Branch',
      address: 'Laus Cafe, Ponce Suites, Doña Vicenta, Poblacion District, Davao City',
      hours: '9:00 AM – 9:00 PM',
    },
    {
      name: 'Sta. Lucia Branch',
      address: 'Laus Cafe, Ground Level, Sta. Lucia Mall Buhangin, Davao City',
      hours: '10:00 AM – 9:00 PM',
    },
  ],
  
  },
  {
    id: 'christianitea',
    name: 'Christianitea',
    category: 'food',
    budget: 'under200',
    hours: '12:00 PM – 10:00 PM',
    description: 'A Davao tea and drinks spot known for milk tea and other refreshments, with a casual late-night atmosphere.',
    image: christianitea,
  },
  {
    id: 'prelaya-cafe',
    name: 'Café Prelaya',
    category: 'coffee',
    budget: '150-200',
    hours: '2:00 PM – 11:00 PM',
    description: 'A cozy coffee and cheesecake spot in Doña Vicenta, known for cheesecake, matcha, coffee, and a relaxing garden-like atmosphere.',
    address: 'Café Prelaya, 2nd Floor, Doña Vicenta Dr, Doña Vicenta, Davao City, 8000 Davao del Sur',
    image: prelayaCafe,
  },
  {
    id: 'steep-kohi',
    name: 'Steep Kohi',
    category: 'matcha',
    budget: '250-300',
    hours: '10:00 AM – 8:00 PM',
    description: 'A small specialty café in Poblacion known for matcha drinks, desserts, and attentive service in a warm, cozy setting.',
    address: 'Steep Kohi, 2nd Floor, 3JM7+FXP, Loyola St, Poblacion District, Davao City, Davao del Sur',
    image: steepKohi,
  },
  {
    id: 'kanto-torres',
    name: 'Kanto Torres',
    category: 'food',
    budget: 'under200',
    hours: '7:00 AM – 3:00 PM',
    description: 'A casual food spot along F. Torres Street, suited for affordable meals and late-day dining.',
    address: 'Kanto Torres, F. Torres St, Poblacion District, Davao City, 8000 Davao del Sur',
    image: kantoTorres,
  },
  {
    id: 'crazy-bite',
    name: 'Crazy Bite',
    category: 'food',
    budget: '200-500',
    hours: '11:00 AM – 10:00 PM',
    description: 'A café and diner with a lively rooftop setting, offering food and drinks in a casual social atmosphere.',
    address: 'Crazy Bite, Near GH office Depot, Monteverde Building, Roofdeck 6th floor, LHL, corner Sales St, Davao City, 8000 Davao del Sur',
    image: crazyBite,
  },
  {
    id: 'tola',
    name: 'Tola',
    category: 'food',
    budget: '500plus',
    hours: '10:00 AM - 10:00 PM',
    description: 'A Filipino restaurant in the Oboza Compound serving Filipino food in a heritage-style setting that works well for relaxed meals and gatherings.',
    address: 'Tola, Oboza Compound, J.P. Laurel Ave, Poblacion District, Davao City, 8000 Davao del Sur',
    image: tola,
  },
  {
    id: 'keepsakes',
    name: 'Keepsakes',
    category: 'food',
    budget: '250-300',
    hours: '10:00 AM - 8:00 PM',
    description: 'A Davao restaurant and café with several locations, offering a comfortable setting for meals, coffee, and casual gatherings.',
    image: keepsakes,

     branches: [
    {
      name: 'Mayon Branch',
      address: 'Keepsakes, Mt. Mayon Street (near Rotunda / DDC), Davao City',
      hours: '12:00 PM – 11:00 PM',
    },
    {
      name: 'Jacinto Branch',
      address: 'Keepsakes, Jacinto Street (Ateneo Blue building), Davao City',
      hours: '10:00 AM – 9:00 PM',
    },
    {
      name: 'Matina Branch',
      address: 'Keepsakes, Matina Town Square, MacArthur Highway, Davao City',
      hours: '10:00 AM – 9:00 PM',
    },
    {
      name: 'Ma-a Branch',
      address: 'Keepsakes, Ma-a Road (ESL Building, in front of Stockbridge International School), Davao City',
      hours: '10:00 AM – 9:00 PM',
    },
  ],

  },
  {
    id: 'rooftop-cafe-bar',
    name: 'Rooftop Cafe Bar',
    category: 'food',
    budget: '300plus',
    hours: '9:00 AM - 11:00 PM',
    description: 'A rooftop restaurant and café in Matina with elevated city views and a late-night atmosphere for food, drinks, and social gatherings.',
    address: 'Rooftop Cafe Bar, 6th Floor, The Peak, J.P. Laurel Ave, Matina, Davao City, 8000 Davao del Sur',
    image: rooftop,
  },
  {
    id: 'pixel-diner-cafe',
    name: 'Pixel Diner Cafe',
    category: 'food',
    budget: '250-300',
    hours: '10:00 AM - 10:00 PM',
    description: 'A retro-style diner and café along V. Mapa serving casual food and drinks in a nostalgic setting.',
    address: 'Pixel Diner Cafe, V. Mapa St., Poblacion District, Davao City, 8000 Davao del Sur',
    image: pixelDinner,
  },
  {
    id: 'bmac',
    name: 'B-MAC Pares Usok',
    category: 'food',
    budget: 'under200',
    hours: '8:00 AM - 10:00 PM',
    description: 'An affordable Davao restaurant known for pares and late-night dining, suited for quick and casual meals.',
    address: 'B-MAC Pares Usok, 3JF4+86V, Poblacion District, Davao City, Davao del Sur',
    image: bmac,
  },
  {
    id: 'taco-dash',
    name: 'Taco Dash',
    category: 'food',
    budget: 'under200',
    hours: '11:00 AM - 10:00 PM',
    description: 'A casual taco restaurant on Lopez Jaena Street offering affordable Mexican-inspired food and drinks.',
    address: 'Taco Dash, Lopez Jaena Street, Poblacion District, Davao City, 8000 Davao del Sur',
    image: tacoDash,

    
      branches: [
    {
      name: 'Lopez Jaena Branch',
      address: 'Taco Dash, Lopez Jaena St., corner V. Mapa St., Poblacion District, Davao City',
      hours: 'Monday to Saturday: 1:00 PM – 12:00 AM',
    },
    {
      name: 'GSIS Branch',
      address: 'Taco Dash, Jupiter St., corner Milkyway St., GSIS Subdivision, Matina, Davao City',
      hours: 'Monday to Sunday: 1:00 PM – 12:00 AM',
    },
  ],
  
  },
  {
    id: 'jgaa-food-and-drinks',
    name: 'JGAA Food and Drinks',
    category: 'food',
    budget: '500plus',
    hours: '10:00 AM - 9:00 PM',
    description: 'A Thai restaurant in Poblacion offering a more dinner-focused setting with late-night hours and a social atmosphere.',
    address: 'JGAA Food and Drinks, 7003 Emilio Jacinto St, Poblacion District, Davao City, 8000 Davao del Sur',
    image: jgaa,
  },
  {
    id: 'delicakes',
    name: 'Delicakes',
    category: 'coffee',
    budget: 'under200',
    hours: '9:00 AM - 8:00 PM',
    description: 'A small coffee shop in Marfori Heights focused on cakes, coffee, and casual sweet treats.',
    address: 'Delicakes, Marfori Heights, Davao City, 8000 Davao del Sur',
    image: delicakes,
},
{
    id: 'huckleberry',
    name: 'Huckleberry',
    category: 'food', 
    budget: '200-500',
    hours: '10:00 AM - 9:00 PM',
    description: 'A charming café known for its artisanal pastries and specialty coffees. The warm ambiance makes it a favorite spot for both locals and tourists.',
    address: 'Huckleberry, Oboza Compound, Rizal St, Poblacion District, Davao City, 8000 Davao del Sur',
    image: huckleberry,
},
 
{
    id: 'fourth-street-cafe',
    name: 'Fourth Street Café',
    category: 'coffee', 
    budget: '150-200',
    hours: '7:00 AM - 10:00 PM',
    description: 'Savor the Heart of Davao City. Elevate your day with premium handcrafted brews, exquisite flavors, and an unforgettable ambiance at Fourth Street Cafe.',
    image: fourthStreetCafe,

    branches: [
    {
      name: 'Poblacion District Branch',
      address: 'Fourth Street Cafe, Barangay Narra St, Poblacion District, Davao City, 8000 Davao del Sur',
      hours: 'Monday to Saturday: 7:00 AM – 10:00 PM',
    },
    {
      name: 'Malvar Street Branch',
      address: 'Fourth Street Cafe, General Malvar Street, across from St. Jude Parish,Davao City',
      hours: 'Monday to Saturday: 6:00 AM – 5:00 AM',
    },
  ],
},
{
    id: 'ureshi',
    name: 'Matcha Ureshi',
    category: 'matcha', 
    budget: '300',
    hours: 'Sunday–Thursday: 11 AM – 11 PM | Friday–Saturday: 11 AM – 12 AM',
    description: 'A a specialty matcha cafe and whisking bar in Davao City that pairs powdered green tea (matcha) with ureshi',
    address: 'Matcha Ureshi, Tavera, Corner V. Mapa St, Davao City, 8000 Davao del Sur',
    image: Ureshi,
},
{
    id: 'blank-space',
    name: 'Blank Space',
    category: 'matcha', 
    budget: '300',
    hours: '9:00 AM - 11:30 PM',
    description: 'Known for specialty espresso, pour-over and filter coffees, matcha drinks, and a casual, minimalist hangout space',
    address: 'Blank Space, 3JM7+FXP, Loyola St, Poblacion District, Davao City, Davao del Sur',
    image: BlankSpace,
},
{
    id: 'a-little-lately',
    name: 'A Little Lately',
    category: 'matcha', 
    budget: '300',
    hours: '9:00 AM - 10:00 PM',
    description: 'A small, hidden coffee shop known for its espresso drinks, ceremonial-grade matcha, and hojicha.',
    address: 'A Little Lately, 2F, Door 5, Commercial Bldg, C. M. Recto St, Poblacion District, Davao City, 8000 Davao del Sur',
    image: ALittleLately,
},
{
    id: 'Koncrete',
    name: 'Koncrete',
    category: 'coffee', 
    budget: '150-200',
    hours: '2:00 PM - 12:00 MN',
    description: 'A coffee shop built around a raw, minimalist, industrial concrete aesthetic or specifically to Koncrete',
    address: 'Koncrete, Marfori Emp townhouse, Amethy, Poblacion District, Davao City, 8000 Davao del Sur',
    image: Koncrete,
},
{
    id: 'hortus-cafe',
    name: 'Hortus Café',
    category: 'coffee', 
    budget: '300plus',
    hours: 'Tues-Thurs 2PM-10PM | Fri-Sun 2PM-11PM',
    description: 'New Greek Inspired Cafe in Davao City. They serve really good food along with their coffee and matcha',
    address: 'Hortus Café, Dizon Compound, Matina Aplaya, Davao City 8000',
    image: Hortus,
},
{
    id: 'kanii-slow-bar',
    name: 'Kanii Slow Bar',
    category: 'coffee', 
    budget: '250-300',
    hours: 'Mon, Wed and Thurs 1pm to 9pm | Fri-Sun 2PM-10PM',
    description: 'A specialty coffee shop in Davao City that serves cold brew, matcha, and food in a cozy and minimalist setting.',
    address: 'Kanii Slow Bar, Emilio Jacinto Ext, Poblacion District, Davao City, Davao del Sur',
    image: Kanii,
},
{
    id: 'third-space',
    name: 'Third Space',
    category: 'coffee', 
    budget: '250',
    hours: '7 AM - 12 MN',
    description: 'the space for every community. slow bar. concept store. studio',
    address: 'Third Space, 3JJ4+JWR Doña Vicenta, Surveyor Street, Bajada, Davao City, 8000 Davao City',
    image: ThirdSpace,
},
{
    id: 'knto-cinco',
    name: 'Knto Cinco',
    category: 'coffee', 
    budget: '300',
    hours: 'Lapu-Lapu: 8:00 AM - 10:00 PM | Puan: 10:00 AM - 5:00 AM',
    description: 'A specialty coffee shop serving 100% Mt. Apo Arabica, ceremonial matcha, and pasta.',
    image: KntoCinco,

    branches: [
    {
      name: 'Lapu-Lapu Branch',
      address: 'Knto Cinco, Crossroads Bldg. corner Porras & Lapu-lapu street, Davao City',
      hours: 'Mon-Tue 10am-12am | Wed-Sun 8am-12am',
    },
    {
      name: 'Puan Branch',
      address: 'Knto Cinco, Carmelo Homes, Puan, Davao City',
      hours: 'Mon-Tue 12nn-12am | Wed-Sun 10am-12mn',
    },
  ],
},
{
    id: 'mandatory-matcha',
    name: 'Mandatory Matcha',
    category: 'matcha', 
    budget: '300',
    hours: 'Wednesday to Monday: 2PM to 9PM | Tuesday: Closed',
    description: 'A cozy cafe in downtown Davao City that specializes in matcha-based drinks offering a serene atmosphere for tea enthusiasts (with wifi & outlets).',
    address: 'Mandatory Matcha, 2nd floor, 115 P Pelayo St, Poblacion District, Davao City, 8000 Davao del Sur',
    image: MandatoryMatcha,
},
{
    id: 'manu-cafe',
    name: 'Manu Café',
    category: 'coffee',
    budget: '300',
    hours: '7 AM - 10 PM',
    description: 'a Japandi-inspired cafe in the Poblacion District of Davao City known for coffee, matcha, hojicha, and savory plates.',
    address: 'Manu Café, Artiaga St, Poblacion District, Davao City, 8000 Davao del Sur',
    image: ManuCafe,
},
{
    id: 'whisk-davao-matcha',
    name: 'Whisk Davao Matcha',
    category: 'matcha',
    budget: '300',
    hours: '9 AM - 11 PM',
    description: 'Matcha, Cacao & Coffee. Whisk began with a simple idea: to create a space where people could pause, reflect, and enjoy a well-crafted drink.',
    address: 'Whisk Davao Matcha, 2nd Floor, Juna the compound, Tulip Dr, Talomo, Davao City, 8000 Davao del Sur',
    image: WhiskDavaoMatcha,
},
{
    id: 'Wu-cafe',
    name: 'Wu Café',
    category: 'coffee',
    budget: '150-200',
    hours: '11 AM - 6 PM | Closed on Sundays',
    description: 'Mid-century-inspired neighborhood coffee shop and cafe.',
    address: 'Wu Café, Purok 2, Barangay Communal, Buhangin, Davao City, Davao del Sur',
    image: WuCafe,
},
{
    id: 'Ginger-cafe',
    name: 'Ginger Café',
    category: 'coffee',
    budget: '150-200',
    hours: 'Mon-Fri: 10 AM - 10 PM | Sat-Sun: 1 PM - 11 PM',
    description: 'Serving coffee, pastries, and drinks in a cozy setting.',
    address: 'Ginger Café, Unit 4, WYA Building, Watusi St, Buhangin, Davao City, Davao del Sur',
    image: GingerCafe,
},
{
    id: 'coffee-maybe',
    name: 'Coffee Maybe',
    category: 'coffee',
    budget: '300',
    hours: '11 AM - 10 PM',
    description: 'Coffee, iced coffee specials, frappes, matcha drinks, non-coffee options. They also have meals, pasta, croffles, sandwiches, cookies, tiramisu cake, and other desserts.',
    address: 'Coffee Maybe, 3J87+F58, Artiaga St, Poblacion District, Davao City, Davao del Sur',
    image: CoffeeMaybe,
},
{
    id: 'reset-cafe',
    name: 'Reset Café',
    category: 'coffee',
    budget: '300',
    hours: 'Wed-Sun: 2 PM - 10 PM | Closed on Monday and Tuesday',
    description: 'positioned as "a place for fresh starts", a coffee shop and café in Davao City that offers a cozy and casual interior suited for solo visits, hangouts, and groups, with Wi-Fi, charging outlets, restroom, takeout, and free street parking.',
    address: 'Reset Café, Juna Subdivision, Road 3-B, Cesario Street, Ecoland Dr, Talomo, Davao City',
    image: ResetCafe,
},
{
    id: 'alkemi',
    name: 'Alkemi -  Matcha & Juicery Bar',
    category: 'matcha',
    budget: '300',
    hours: '11 AM - 11 PM',
    description: 'a modern cafe and beverage spot known for Japanese matcha drinks, fresh juices, and DIY whisk-your-own matcha options',
    address: 'Alkemi, Door #2, JLMC Building, J. Luna St, Poblacion District, Davao City, 8000 Davao del Sur',
    image: Alkemi,
},
{
    id: 'kisom-atelier',
    name: 'KISOM Atelier',
    category: 'matcha',
    budget: '300',
    hours: '8 AM - 10 PM',
    description: 'Aspecialty matcha, tea, and coffee shop.',
    address: 'KISOM Atelier, Unit 1A, DGGG Y10 Bldg, Corner Emilio Jacinto St, Poblacion District, Davao City, 8000 Davao del Sur',
    image: KisomAtelier,
},
{
    id: 'kinn-&-friends',
    name: 'Kinn & Friends',
    category: 'matcha',
    budget: '150-200',
    hours: '8 AM - 10 PM',
    description: 'A 100% plant-based specialty coffee, matcha, and bakery cafe',
    address: 'Kinn & Friends, Commercial Complex, Door 1&2 Bldg. III, Fuente Juan Luna, J. Luna St, Poblacion District, Davao City, 8000 Davao del Sur',
    image: KinnAndFriends,
},
{
    id: 'mylk',
    name: 'MYLK',
    category: 'matcha',
    budget: '250',
    hours: '7 AM - 9 PM',
    description: 'A 100% plant-based micro coffee shop and neighborhood cafe, aside from that they also have treats and rice bowls',
    address: 'MYLK, Values School Building, Marfori Heights, Ruby St, Poblacion District, Davao City, 8000 Davao del Sur',
    image: Mylk,
},
{
    id: 'thirdy-third',
    name: 'Thirdy Third',
    category: 'matcha',
    budget: '250-300',
    hours: 'Mon-Thu: 11 AM - 9:30 PM | Fri-Sun: 11 AM - 10:30 PM',
    description: 'A cozy little plant-based cafe that offers matcha drinks, coffee, pasta, and rice meals in a relaxed setting.',
    address: 'Thirdy Third, Unit 5, Diamond Piazza, Lapu-Lapu St, Agdao, Poblacion District, Davao City, 8000 Davao del Sur',
    image: ThirdyThird,
},
{
    id: 'p.o.c',
    name: 'P.O.C',
    category: 'matcha',
    budget: '250-300',
    hours: '10 AM - 9 PM',
    description: 'A specialty coffee and matcha café known for curated espresso drinks, Japanese matcha blends, and pastries.',
    address: 'P.O.C, Unit 1, Segue Building Corner Marang Street, Tulip Dr, Barangay Matina Crossing, Talomo, Davao City, 8000 Davao del Sur',
    image: POC,
},
{
    id: 'olo',
    name: 'OLO',
    category: 'coffee',
    budget: '150-200',
    hours: '11 AM - 9 PM',
    description: 'Aspecialty café and kissaten-style coffee spot tucked inside a quiet neighborhood that is known for its calm, laid-back atmosphere, the café blends specialty espresso and creative drinks with a refreshed, wood-accented interior and outdoor seating.',
    address: 'OLO, Phase 1, 319, ecoland, 6 A st, Davao City, 8000 Davao del Sur',
    image: OLO,
},
{
    id: 'aoki-matcha',
    name: 'Aoki Matcha',
    category: 'matcha',
    budget: '250',
    hours: 'Mon-Sat: 10 AM - 12 MN | Closed on Sundays',
    description: 'A matcha-focused cafe and coffee collaboration in Davao City, known for Japanese ceremonial-grade matcha, hojicha, and pastries.',
    address: 'Aoki Matcha, DOOR #4, Cope Development Building, C. M. Recto St, Poblacion District, Davao City, 8000 Davao del Sur',
    image: AokiMatcha,
},
{
    id: 'sig-cafe',
    name: 'Sig Cafe',
    category: 'coffee',
    budget: '150-200',
    hours: 'Mon-Sun: 11 AM - 1 AM',
    description: 'A cozy home-style coffee shop inspired by the Bisaya word "sige" (always). It blends a Korean-inspired Pinoy homey vibe with coffee, hearty meals, and resident cats that sometimes wander around.',
    address: 'Sig Cafe, B.O, 46 Lacson St, Obrero, Davao City, 8000 Davao del Sur',
    image: SigCafe,
},
{
    id: 'cafe-racer',
    name: 'Café Racer',
    category: 'coffee', 
    budget: '300',
    hours: 'Wednesday to Monday: 2PM to 9PM | Tuesday: Closed',
    description: 'Pairs specialty coffee and ceremonial matcha with smoked rice dishes and late-night hours, creating a unique and inviting experience for coffee and matcha enthusiasts.',
    image: CafeRacer,

    branches: [
    {
      name: 'Sandawa Branch',
      address: 'Café Racer, D6 2F, Berld Bldg, Guillermo E. Torres St, Talomo, Davao City',
      hours: '12 PM-12 AM',
    },
    {
      name: 'Lanang Branch',
      address: 'Café Racer, Lanang, Davao City',
      hours: '10 AM-2 AM',
    },
  ],
},

]