import { Business } from '../types';

export const BUSINESSES: Business[] = [
  {
    id: 1,
    name: 'ቡና ቆልቶ ወደ ገብያ ማወጣት',
    amharicName: 'ቡና ቆልቶ ወደ ገብያ ማወጣት',
    englishName: 'Coffee Roasting & Packaging',
    description: 'የኢትዮጵያ አንደኛ ደረጃ የጥሬ ቡና ምርትን በተገቢው ደረጃ ቆልቶ፣ ፈጭቶ በናይትሮጅን በታሸገ ፓኬት ለሀገር ውስጥ ሱፐርማርኬቶች፣ ካፌዎች እና ሆቴሎች ማቅረብ። ከፍተኛ የትርፍ ህዳግ ያለውና በቀላሉ ሊስፋፋ የሚችል ምርጥ የንግድ ዘርፍ ነው።',
    category: 'የምግብና መጠጥ ማቀነባበሪያ',
    categoryId: 1,
    city: 'አዲስ አበባ',
    phone: '+251911234567',
    website: 'https://ethiosuggestion.com/coffee',
    videoUrl: 'https://www.youtube.com/watch?v=7uK3g9u9L3M',
    videoProvider: 'youtube',
    videoId: '7uK3g9u9L3M',
    thumbnailUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
    estimatedCapitalETB: '250,000 - 600,000 ብር',
    minCapital: 250000,
    maxCapital: 600000,
    isFeatured: true,
    machinery: [
      { name: 'የቡና መቁያ ማሽን (Commercial Coffee Roaster)', spec: 'በአንድ ዙር 5-10 ኪ.ግ የሚቆላ ጋዝ/ኤሌክትሪክ', estimatedCostETB: '200,000 ብር' },
      { name: 'የኢንዱስትሪ ቡና መፍጫ (Heavy Duty Grinder)', spec: 'በሰዓት እስከ 40 ኪ.ግ መፍጨት የሚችል', estimatedCostETB: '65,000 ብር' },
      { name: 'ቀጣይነት ያለው የማሸጊያ ማሽን (Continuous Band Sealer with Nitrogen)', spec: 'በአየር መከላከያ ቫልቭ ማሸጊያ የታገዘ', estimatedCostETB: '45,000 ብር' },
      { name: 'ትክክለኛ ዲጂታል ሚዛን', spec: 'ከ0.1 ግራም እስከ 30 ኪ.ግ', estimatedCostETB: '10,000 ብር' }
    ],
    rawMaterials: [
      'የታጠበና ያልታጠበ ጥሬ ቡና (ይርጋጨፌ፣ ሲዳማ፣ ጅማ)',
      'የአሉሚኒየም ፎይል ባለቫልቭ የማሸጊያ ከረጢቶች (Stand-up Pouches with One-Way Degassing Valve)',
      'ብራንድ የተደረጉ ሌብሎችና ካርቶኖች'
    ],
    targetMarket: 'የአካባቢ ሱፐርማርኬቶች፣ ካፌዎች፣ ሆቴሎች፣ ሬስቶራንቶች እና የቢሮ ደንበኞች።',
    stepsToStart: [
      'የንግድ ስም ምዝገባና የንግድ ፍቃድ ከንግድና ኢንዱስትሪ ሚኒስቴር ማውጣት',
      'የኢትዮጵያ የምግብና መድሃኒት ባለስልጣን (EFDA) የጥራት ማረጋገጫ ማግኘት',
      'ተስማሚ ቦታ ማዘጋጀት (አየር ማናፈሻና የእሳት አደጋ መከላከያ ያለው)',
      'ማሽኖችን ገጥሞ የሙከራ ቆላ ማካሄድ እና የጥራት ደረጃውን ማረጋገጥ'
    ]
  },
  {
    id: 2,
    name: 'የሎሊፖፕ ማምረቻ ንግድ',
    amharicName: 'የሎሊፖፕ ማምረቻ ንግድ',
    englishName: 'Lollipop / Candy Manufacturing',
    description: 'በህፃናትና ወጣቶች ዘንድ ከፍተኛ ተወዳጅነት ያላቸውን የተለያዩ ቀለማትና ጣዕም ያላቸው ሎሊፖፖች በከፊል አውቶማቲክ ማሽን በማምረት በጅምላ የማከፋፈል ስራ። ፈጣን የካፒታል ተመላሽ ያለው ነው።',
    category: 'የምግብና መጠጥ ማቀነባበሪያ',
    categoryId: 1,
    city: 'አዳማ',
    phone: '+251922334455',
    videoUrl: 'https://www.youtube.com/watch?v=Jm3X1r8YvB0',
    videoProvider: 'youtube',
    videoId: 'Jm3X1r8YvB0',
    thumbnailUrl: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=600&q=80',
    estimatedCapitalETB: '350,000 - 750,000 ብር',
    minCapital: 350000,
    maxCapital: 750000,
    isFeatured: true,
    machinery: [
      { name: 'የስኳር ማፍያ ቦይለር (Sugar Dissolving Cooker)', spec: 'ከማይዝግ ብረት (Stainless Steel 304) የተሰራ 50 ሊትር', estimatedCostETB: '140,000 ብር' },
      { name: 'የከረሜላ ማቀዝቀዣ ጠረጴዛ', spec: 'የውሃ ዑደት ያለው የብረት ጠረጴዛ', estimatedCostETB: '35,000 ብር' },
      { name: 'ሎሊፖፕ መቅረጫና እንጨት መግጠሚያ ማሽን', spec: 'በደቂቃ ከ80-120 ፍሬ የሚሰራ', estimatedCostETB: '220,000 ብር' },
      { name: 'አውቶማቲክ ፒሎው ማሸጊያ ማሽን', spec: 'ነጠላ ፍሬ ማሸጊያ', estimatedCostETB: '95,000 ብር' }
    ],
    rawMaterials: [
      'የተጣራ ነጭ ስኳር',
      'ፈሳሽ ግሉኮስ (Liquid Glucose)',
      'የምግብ ቀለሞችና ተፈጥሯዊ ጣዕሞች (ፍራፍሬ፣ ወተት)',
      'የፕላስቲክ/የወረቀት ሎሊፖፕ እንጨቶች'
    ],
    targetMarket: 'የአካባቢ ጅምላ ሻጮች፣ የሰፈር ሱቆች፣ የትምህርት ቤት ሻይ ቤቶች።',
    stepsToStart: [
      'የምግብ ንፅህና ደረጃውን የጠበቀ ክፍል ማዘጋጀት',
      'የምግብና መድሃኒት ፍቃድ ማግኘት',
      'ጥሬ እቃዎችን በአስተማማኝ ሁኔታ ከጅምላ አቅራቢዎች ጋር መዋዋል',
      'ምርትን በወኪል አከፋፋዮች በኩል ማሰራጨት'
    ]
  },
  {
    id: 3,
    name: 'ኤንቨሎፕ ወይም ፖስታን የማምረት',
    amharicName: 'ኤንቨሎፕ ወይም ፖስታን የማምረት',
    englishName: 'Envelope & Paper Bag Making',
    description: 'የፕላስቲክ ከረጢት አጠቃቀም እየቀነሰ በመምጣቱ ምክንያት በከፍተኛ ፍጥነት ተፈላጊ የሆኑ የወረቀት ፖስታዎችንና ቦርሳዎችን የማምረት ስራ። ለባንኮች፣ ለሆስፒታሎች፣ ለፋርማሲዎችና ለልብስ ሱቆች ማቅረብ።',
    category: 'የወረቀትና ማሸጊያ ስራዎች',
    categoryId: 4,
    city: 'አዲስ አበባ',
    phone: '+251933445566',
    videoUrl: 'https://www.youtube.com/watch?v=F3xZ8f3B8pE',
    videoProvider: 'youtube',
    videoId: 'F3xZ8f3B8pE',
    thumbnailUrl: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80',
    estimatedCapitalETB: '200,000 - 450,000 ብር',
    minCapital: 200000,
    maxCapital: 450000,
    isFeatured: false,
    machinery: [
      { name: 'የወረቀት ማጠፊያና ማጣበቂያ ማሽን', spec: 'በሰዓት 2500 - 3500 ፖስታ የሚሰራ', estimatedCostETB: '160,000 ብር' },
      { name: 'የወረቀት መቁረጫ ማሽን (Paper Guillotine Cutter)', spec: 'በአንድ ጊዜ እስከ 500 ወረቀት የሚቆርጥ', estimatedCostETB: '40,000 ብር' },
      { name: 'ቀላል የማተሚያ ፕሬስ (Screen Printing Unit)', spec: 'ሎጎና አድራሻ ማተሚያ', estimatedCostETB: '20,000 ብር' }
    ],
    rawMaterials: ['ክራፍት ወረቀት (Kraft Paper 70-120 GSM)', 'ውሃ-ተኮር ማጣበቂያ (PVA Glue)', 'የማተሚያ ቀለሞች'],
    targetMarket: 'ባንኮች፣ የህክምና ክሊኒኮች፣ ላቦራቶሪዎች፣ ፖስታ ቤቶች፣ ቡቲኮች።',
    stepsToStart: [
      'የወረቀት ጥቅሎችን ከውጭ አስመጪዎች ወይም ከአገር ውስጥ ፋብሪካ መረከብ',
      'የማሽን አቀማመጥና የኤሌክትሪክ መስመር ማስተካከል',
      'የተጠቃሚ ድርጅቶችን ፍላጎት በናሙና አሳይቶ የትዕዛዝ ውል መፈረም'
    ]
  },
  {
    id: 4,
    name: 'የቲማቲም ድልህ ማምረት ንግድ',
    amharicName: 'የቲማቲም ድልህ ማምረት ንግድ',
    englishName: 'Tomato Paste Processing',
    description: 'በወቅቱ በዝቅተኛ ዋጋ የሚገኘውን ትኩስ ቲማቲም በማቀነባበርና በማትነን ረጅም ጊዜ የሚቆይ ጥራት ያለው የቲማቲም ድልህ (Tomato Paste) በማዘጋጀት በጣሳ ወይም በጠርሙስ ማሸግ። ብክነትን የሚያስቀር ትርፋማ ንግድ።',
    category: 'የምግብና መጠጥ ማቀነባበሪያ',
    categoryId: 1,
    city: 'ሐዋሳ',
    phone: '+251911889900',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    videoProvider: 'youtube',
    videoId: 'LXb3EKWsInQ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80',
    estimatedCapitalETB: '400,000 - 900,000 ብር',
    minCapital: 400000,
    maxCapital: 900000,
    isFeatured: true,
    machinery: [
      { name: 'የቲማቲም ማጠቢያና መፍጫ ማሽን (Pulper/Crusher)', spec: 'ልጣጩንና ፍሬውን የሚለይ 200 ኪ.ግ/ሰዓት', estimatedCostETB: '180,000 ብር' },
      { name: 'የቫኪዩም ትነት ቦይለር (Concentration Kettle)', spec: 'ባለ ድርብ ግድግዳ በእንፋሎት የሚሰራ', estimatedCostETB: '230,000 ብር' },
      { name: 'ጠርሙስ/ቆርቆሮ ማሸጊያና ስቴሪላይዘር', spec: 'ሙቀት ሰጪ አውቶክሌቭ', estimatedCostETB: '120,000 ብር' }
    ],
    rawMaterials: ['ትኩስ የበሰለ ቲማቲም (የሪፍት ቫሊ አምራቾች)', 'የተፈጨ ጨው እና ሲትሪክ አሲድ', 'የማሸጊያ ቆርቆሮዎች/ጠርሙሶች'],
    targetMarket: 'የምግብ ቤቶች፣ ሆቴሎች፣ ሰራዊት/ዩኒቨርሲቲ ካፌዎች እና የከተማ ሸማቾች።',
    stepsToStart: [
      'ከገበሬዎች ወይም ህብረት ስራ ማህበራት ጋር የአቅርቦት ስምምነት መፍጠር',
      'የምርት ጥራት ደረጃን (Brix level 28-30%) መቆጣጠር',
      'በኤፍዲኤ (EFDA) የምግብ ፈቃድ ማረጋገጫ ማጠናቀቅ'
    ]
  },
  {
    id: 5,
    name: 'የሚስማር ማምረቻ ማሽኖች',
    amharicName: 'የሚስማር ማምረቻ ማሽኖች',
    englishName: 'Wire Nail Making Machinery',
    description: 'በግንባታው ዘርፍ ያለማቋረጥ የሚፈለጉ የተለያዩ መጠን ያላቸውን ሚስማሮች ከጥሬ ሽቦ (Wire Rod) በማምረት ለግንባታ እቃዎች መደብሮችና ተቋራጮች ማቅረብ። ምርቱ የማይበላሽና ከፍተኛ ተፈላጊነት ያለው ነው።',
    category: 'የብረታ ብረት ስራዎች',
    categoryId: 2,
    city: 'ደብረ ዘይት / ቢሾፍቱ',
    phone: '+251912667788',
    videoUrl: 'https://www.youtube.com/watch?v=5U0x9D9T2lA',
    videoProvider: 'youtube',
    videoId: '5U0x9D9T2lA',
    thumbnailUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    estimatedCapitalETB: '500,000 - 1,200,000 ብር',
    minCapital: 500000,
    maxCapital: 1200000,
    isFeatured: true,
    machinery: [
      { name: 'አውቶማቲክ የሚስማር መቁረጫ ማሽን (Z94-4C Automatic Nail Machine)', spec: 'ከ 2 እስከ 4 ኢንች ሚስማር፣ በደቂቃ 350 ፍሬ', estimatedCostETB: '380,000 ብር' },
      { name: 'ሚስማር ፖሊሽ ማድረጊያ ከበሮ (Polishing Drum)', spec: 'በአንድ ዙር 400 ኪ.ግ የሚያጸዳ', estimatedCostETB: '85,000 ብር' },
      { name: 'የቢላዋ መሳያ ማሽን (Grinder/Sharpener)', spec: 'የሚስማር ራስና ጫፍ መቁረጫ ቢላዎች መሳያ', estimatedCostETB: '30,000 ብር' }
    ],
    rawMaterials: ['የተሳበ ጥሬ ብረት ሽቦ (Q195 Low Carbon Steel Wire)', 'መጋዝ ፍቅፋቂ (Sawdust) ለፖሊሽ ማድረጊያ', 'የካርቶን ወይም የጆንያ ማሸጊያዎች'],
    targetMarket: 'የግንባታ እቃዎች መደብሮች፣ አናፂዎች፣ ተቋራጮችና የሃርድዌር ሱቆች።',
    stepsToStart: [
      'የ3-ፌዝ ኤሌክትሪክ ሃይል (380V) ያለው መጋዘን ማዘጋጀት',
      'ጥሬ ሽቦ ከብረታ ብረት ፋብሪካዎች ማዘዝ',
      'የሚስማር ጥራትን (የጭንቅላቱ ቅርጽና ሹልነት) ተቆጣጥሮ ማሸግ'
    ]
  },
  {
    id: 6,
    name: 'ብሎኬት ማምረት ንግድ',
    amharicName: 'ብሎኬት ማምረት ንግድ',
    englishName: 'Concrete Hollow Block Manufacturing',
    description: 'በፍጥነት እያደገ ላለው የመኖሪያና የንግድ ቤቶች ግንባታ በስፋት የሚያስፈልጉ የ15፣ 20 እና 10 ሳ.ሜ የኮንክሪት ብሎኬቶችን በንዝረት ማሽን የማምረት ስራ።',
    category: 'የግንባታ ግብዓቶች',
    categoryId: 3,
    city: 'ባህር ዳር',
    phone: '+251918334455',
    videoUrl: 'https://www.youtube.com/watch?v=R9K1x4M7Yd8',
    videoProvider: 'youtube',
    videoId: 'R9K1x4M7Yd8',
    thumbnailUrl: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=600&q=80',
    estimatedCapitalETB: '300,000 - 800,000 ብር',
    minCapital: 300000,
    maxCapital: 800000,
    isFeatured: false,
    machinery: [
      { name: 'ንዝረት ያለው ተንቀሳቃሽ የብሎኬት ማሽን (Egg Laying Block Machine)', spec: 'በአንድ ዙር 4-6 ብሎኬት የሚያመርት', estimatedCostETB: '190,000 ብር' },
      { name: 'የኮንክሪት ማደባለቂያ ፓን ሚክሰር (Pan Mixer 350L)', spec: 'ኤሌክትሪክ ወይም ዲሴል ሞተር', estimatedCostETB: '110,000 ብር' },
      { name: 'የእጅ ጋሪዎች፣ አካፋዎችና የውሃ መርጫ ቧንቧ', spec: 'ለማድረቂያ ቦታ', estimatedCostETB: '25,000 ብር' }
    ],
    rawMaterials: ['ሲሚንቶ (Dangote, Derba, Muger)', '0-1 እና 0-2 ስስ ጠጠር (Basalt Crushed Aggregate)', 'ቀይ አሸዋ ወይም የድንጋይ ዱቄት', 'ውሃ'],
    targetMarket: 'የአካባቢው ህንፃ ግንበኞች፣ የግል ቤት ሰሪዎች፣ የሪልስቴት ፕሮጀክቶች።',
    stepsToStart: [
      'ክፍት እና ጠፍጣፋ የማድረቂያ መሬት ማዘጋጀት',
      'ጥሬ እቃዎችን በአቅራቢያ ካሉ ክረሸሮች ማቅረብ',
      'ብሎኬቱ ከተመረተ በኋላ ቢያንስ ለ7 ቀናት ውሃ በማጠጣት ጥንካሬውን ማሳደግ'
    ]
  },
  {
    id: 7,
    name: 'የካልሲ የማምረት ንግድ',
    amharicName: 'የካልሲ የማምረት ንግድ',
    englishName: 'Socks Knitting & Textile Finishing',
    description: 'በኮምፒውተር የሚመሩ ዘመናዊ የካልሲ መሸመኛ ማሽኖችን በመጠቀም ለወንዶች፣ ለሴቶችና ለህፃናት የሚሆኑ የተለያዩ ዲዛይንና ጥራት ያላቸውን ካልሲዎች የማምረት ስራ።',
    category: 'ጨርቃጨርቅና ስፌት',
    categoryId: 5,
    city: 'አዲስ አበባ',
    phone: '+251911445588',
    videoUrl: 'https://www.youtube.com/watch?v=uK7Y3m4Xw9P',
    videoProvider: 'youtube',
    videoId: 'uK7Y3m4Xw9P',
    thumbnailUrl: 'https://images.unsplash.com/photo-1582966779680-960259b95499?auto=format&fit=crop&w=600&q=80',
    estimatedCapitalETB: '280,000 - 650,000 ብር',
    minCapital: 280000,
    maxCapital: 650000,
    isFeatured: false,
    machinery: [
      { name: 'ኮምፒውተራይዝድ የካልሲ መሸመኛ ማሽን (Automatic Socks Knitting)', spec: 'ባለ 144 ወይም 168 መርፌ፣ በ24 ሰዓት 250 ጥንድ', estimatedCostETB: '260,000 ብር' },
      { name: 'የጣት ማያያዣ ማሽን (Toe Linking Machine)', spec: 'የፊት ጫፍ መስፊያ', estimatedCostETB: '40,000 ብር' },
      { name: 'የእንፋሎት ካልሲ ማስተካከያ (Boarding Machine)', spec: 'የእግር ቅርጽ ያለው የኤሌክትሪክ አይረን', estimatedCostETB: '35,000 ብር' }
    ],
    rawMaterials: ['ጥጥ ክር (Cotton Yarn 30s/21s)', 'ስፓንዴክስ / ኤላስቲክ ክር (Spandex / Rubber thread)', 'ናይሎን ሽፋን', 'የካርቶን ሌብሎችና ፕላስቲክ ማንጠልጠያዎች'],
    targetMarket: 'መርካቶ ጅምላ ነጋዴዎች፣ የልብስ መደብሮች፣ ትምህርት ቤቶች (የደንብ ልብስ ካልሲ)።',
    stepsToStart: [
      'የማሽን ፕሮግራሚንግና ዲዛይን ሶፍትዌር ማዋቀር',
      'የጥጥ ክር አቅርቦት ከሀገር ውስጥ ፈታዮች ወይም አስመጪዎች ማግኘት',
      'የናሙና ፓኬጆችን ለጅምላ ነጋዴዎች አቅርቦ ትዕዛዝ መቀበል'
    ]
  },
  {
    id: 8,
    name: 'የተፈጨ ድንጋይ ማምረቻ ንግድ',
    amharicName: 'የተፈጨ ድንጋይ ማምረቻ ንግድ',
    englishName: 'Stone Crushing & Aggregate Production',
    description: 'ለአስፋልት፣ ለህንፃ ግንባታ እና ለኮንክሪት ስራዎች የሚውሉ የተለያየ መጠን ያላቸው የጠጠር አይነቶችን (0-1, 0-2, 0-3) ድንጋይን በመፍጨትና በመለየት ለኮንትራክተሮች ማቅረብ።',
    category: 'የግንባታ ግብዓቶች',
    categoryId: 3,
    city: 'ድሬዳዋ',
    phone: '+251925667799',
    videoUrl: 'https://www.youtube.com/watch?v=3K0p9U4J8uY',
    videoProvider: 'youtube',
    videoId: '3K0p9U4J8uY',
    thumbnailUrl: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=600&q=80',
    estimatedCapitalETB: '900,000 - 2,500,000 ብር',
    minCapital: 900000,
    maxCapital: 2500000,
    isFeatured: false,
    machinery: [
      { name: 'አነስተኛ የመንጋጭላ ክረሸር (Small Jaw Crusher PE250x400)', spec: 'በሰዓት ከ10-15 ቶን ድንጋይ የሚሰብር', estimatedCostETB: '680,000 ብር' },
      { name: 'የድንጋይ መለያ ወንፊት (Vibrating Screen)', spec: '3 ደረጃ መለያ ወንፊት', estimatedCostETB: '190,000 ብር' },
      { name: 'ኮንቬየር ቤልት (Conveyor Belts 3 Units)', spec: 'ምርት ማስተላለፊያ', estimatedCostETB: '120,000 ብር' }
    ],
    rawMaterials: ['ጥሬ የባዛልት ድንጋይ (ከኳሪ የሚወጣ)', 'የማሽን ቅባቶችና የናፍጣ ነዳጅ'],
    targetMarket: 'የመንገድና ህንፃ ተቋራጮች፣ የብሎኬት አምራቾች፣ የማዘጋጃ ቤት ግንባታዎች።',
    stepsToStart: [
      'የማዕድንና ማውጣት ፈቃድ ከክልሉ ማዕድን ቢሮ ማግኘት',
      'የአካባቢ ተፅዕኖ ግምገማ (EIA) ሰነድ ማጽደቅ',
      'የኤሌክትሪክ ኃይል ወይም ጀነሬተር በማዘጋጀት ወደ ስራ መግባት'
    ]
  },
  {
    id: 9,
    name: 'የፕላስቲክ ጀሪካኖች ማምረቻ',
    amharicName: 'የፕላስቲክ ጀሪካኖች ማምረቻ',
    englishName: 'Plastic Jerrycan Blow Molding',
    description: 'የዘይት፣ የኬሚካል፣ የሳሙናና የውሃ መያዣ የሚሆኑ ከ1 ሊትር እስከ 5 ሊትር መጠን ያላቸውን የፕላስቲክ ጀሪካኖች በብሎው ሞልዲንግ ቴክኖሎጂ ማምረት።',
    category: 'የኬሚካልና ፕላስቲክ ውጤቶች',
    categoryId: 6,
    city: 'አዲስ አበባ',
    phone: '+251911776655',
    videoUrl: 'https://www.youtube.com/watch?v=4Y9x3J2k1Lm',
    videoProvider: 'youtube',
    videoId: '4Y9x3J2k1Lm',
    thumbnailUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80',
    estimatedCapitalETB: '700,000 - 1,800,000 ብር',
    minCapital: 700000,
    maxCapital: 1800000,
    isFeatured: true,
    machinery: [
      { name: 'ኤክስትሩዥን ብሎው ሞልዲንግ ማሽን (HDPE Extrusion Blow Molding)', spec: 'ድርብ ጣቢያ (Double Station) 5 ሊትር አቅም', estimatedCostETB: '590,000 ብር' },
      { name: 'የሻጋታ ማቀዝቀዣ (Industrial Water Chiller)', spec: '3HP ፈጣን ማቀዝቀዣ', estimatedCostETB: '85,000 ብር' },
      { name: 'የአየር ኮምፕረሰር (High Pressure Air Compressor)', spec: '30 ባር ግፊት', estimatedCostETB: '95,000 ብር' }
    ],
    rawMaterials: ['HDPE ፕላስቲክ ጥሬ እቃ (Blow Grade Granules)', 'ማስተርባች ከለር (Masterbatch - ቢጫ፣ ሰማያዊ፣ ነጭ)', 'የክዳን ማሸጊያ ፎይሎች'],
    targetMarket: 'የምግብ ዘይት ፋብሪካዎች፣ የፈሳሽ ሳሙና አምራቾች፣ ኬሚካል አከፋፋዮች።',
    stepsToStart: [
      'የፕላስቲክ ጥሬ እቃ ከውጭ አስመጪዎች ወይም ከአገር ውስጥ ሪሳይክል አድራጊዎች ማግኘት',
      'የሻጋታ (Mould) ዲዛይን እንደ ደንበኛው ፍላጎት ማስተካከል',
      'የፍሳሽ መከላከያ ሙከራ (Leakage test) ማካሄድ'
    ]
  },
  {
    id: 10,
    name: 'የሻማ ማምረቻ ንግድ',
    amharicName: 'የሻማ ማምረቻ ንግድ',
    englishName: 'Candle Molding & Packing',
    description: 'ለቤተክርስቲያን፣ ለመኖሪያ ቤቶች መብራት መቆራረጥ እና ለዝግጅቶች የሚሆኑ የተለያየ ርዝመትና ውፍረት ያላቸውን ነጭና ባለቀለም ሻማዎች በአነስተኛ ካፒታል ማምረት።',
    category: 'የኬሚካልና ፕላስቲክ ውጤቶች',
    categoryId: 6,
    city: 'መቀሌ',
    phone: '+251934556677',
    videoUrl: 'https://www.youtube.com/watch?v=9X3m2K1v0Po',
    videoProvider: 'youtube',
    videoId: '9X3m2K1v0Po',
    thumbnailUrl: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=600&q=80',
    estimatedCapitalETB: '120,000 - 300,000 ብር',
    minCapital: 120000,
    maxCapital: 300000,
    isFeatured: false,
    machinery: [
      { name: 'በእጅ የሚሰራ የሻማ ሻጋታ ማሽን (Manual Candle Molding Machine)', spec: 'በአንድ ዙር ከ120 እስከ 240 ሻማ የሚሰራ', estimatedCostETB: '85,000 ብር' },
      { name: 'የሰም ማቅለጫ ታንክ (Wax Melting Tank with Thermostat)', spec: 'የሙቀት መቆጣጠሪያ ያለው', estimatedCostETB: '30,000 ብር' },
      { name: 'የክር መሳቢያና ማሸጊያ ኪት', spec: 'የጥጥ ክር መግጠሚያ', estimatedCostETB: '15,000 ብር' }
    ],
    rawMaterials: ['ፓራፊን ሰም (Fully Refined Paraffin Wax 58-60)', 'ስቲያሪክ አሲድ (Stearic Acid - ለጥንካሬ)', 'የሻማ ጥጥ ክር (Braided Cotton Wick)', 'ማሸጊያ ካርቶኖች'],
    targetMarket: 'የሀይማኖት ተቋማት፣ የሰፈር ሱቆች፣ የጅምላ ማከፋፈያዎች።',
    stepsToStart: [
      'ቀላል የመኖሪያ ወይም አነስተኛ ሼድ ክፍል ማዘጋጀት',
      'የሰም፣ ስቲያሪክ አሲድና ክር ጥምርታን በትክክል መመጠን',
      'በደርዘን በማሸግ ለተጠቃሚዎች ማሰራጨት'
    ]
  },
  {
    id: 11,
    name: 'ጥልፍ ማምረት ንግድ',
    amharicName: 'ጥልፍ ማምረት ንግድ',
    englishName: 'Computerized Embroidery on Habesha Dresses & Uniforms',
    description: 'በሀበሻ ቀሚሶች፣ በካፖርቶች፣ በሆቴል/ትምህርት ቤት ዩኒፎርሞች እና በቲሸርቶች ላይ በኮምፒውተር የታገዘ ዘመናዊና ባህላዊ የጥልፍ ስራዎችን በብዛትና በጥራት ማምረት።',
    category: 'ጨርቃጨርቅና ስፌት',
    categoryId: 5,
    city: 'አዲስ አበባ',
    phone: '+251911990011',
    videoUrl: 'https://www.youtube.com/watch?v=7P1m0N3b4Vc',
    videoProvider: 'youtube',
    videoId: '7P1m0N3b4Vc',
    thumbnailUrl: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=600&q=80',
    estimatedCapitalETB: '350,000 - 850,000 ብር',
    minCapital: 350000,
    maxCapital: 850000,
    isFeatured: true,
    machinery: [
      { name: 'ባለ 4 ወይም 6 ራስ ኮምፒውተራይዝድ ጥልፍ ማሽን (Multi-head Embroidery)', spec: 'በደቂቃ 1000 ስፌት፣ ባለ 12 ቀለማት መርፌ', estimatedCostETB: '480,000 ብር' },
      { name: 'የጥልፍ ዲዛይን ሶፍትዌር (Wilcom / Dahao Software)', spec: 'ባህላዊ የጥበብ ዲዛይን መቅረጫ', estimatedCostETB: '35,000 ብር' },
      { name: 'የጥልፍ ፍሬሞችና ቦቢን ማጠፊያ', spec: 'የተለያየ መጠን ያላቸው ፍሬሞች', estimatedCostETB: '20,000 ብር' }
    ],
    rawMaterials: ['የተለያዩ ቀለማት የፖሊስተር የጥልፍ ክሮች (Rayon/Polyester Threads)', 'የስር ጨርቅ ወረቀት (Backing Paper / Tearaway)', 'የወርቅና የብር ዝንጣፊ ክሮች (Metallic Yarns)'],
    targetMarket: 'የባህል ልብስ ሰሪዎች፣ የደንብ ልብስ አቅራቢዎች፣ ፋሽን ዲዛይነሮች።',
    stepsToStart: [
      'ተፈላጊ ባህላዊና ዘመናዊ የጥበብ ዲዛይኖችን በሶፍትዌር መቅረፅ',
      'ከባህል ልብስ ስፌት ቤቶች ጋር ተቀናጅቶ መስራት',
      'በማህበራዊ ሚዲያ (ቲክቶክና ቴሌግራም) ስራዎችን ማስተዋወቅ'
    ]
  },
  {
    id: 12,
    name: 'ሶፍት የማምረቻ ስራ ንግድ',
    amharicName: 'ሶፍት የማምረቻ ስራ ንግድ',
    englishName: 'Facial & Toilet Tissue Paper Converting',
    description: 'ትላልቅ የወረቀት ጥቅሎችን (Jumbo Rolls) በመግዛት በከፊል አውቶማቲክ ማሽን ቆርጦ፣ አጣጥፎና አሽጎ የጠረጴዛ፣ የመኪናና የሽንት ቤት ሶፍቶችን ለገበያ ማቅረብ። በየቀኑ የሚፈለግ ምርት።',
    category: 'የወረቀትና ማሸጊያ ስራዎች',
    categoryId: 4,
    city: 'አዳማ',
    phone: '+251912445566',
    videoUrl: 'https://www.youtube.com/watch?v=2T8u4M9j0Lk',
    videoProvider: 'youtube',
    videoId: '2T8u4M9j0Lk',
    thumbnailUrl: 'https://images.unsplash.com/photo-1584556812952-905ffd0c611a?auto=format&fit=crop&w=600&q=80',
    estimatedCapitalETB: '450,000 - 1,100,000 ብር',
    minCapital: 450000,
    maxCapital: 1100000,
    isFeatured: true,
    machinery: [
      { name: 'የወረቀት ጥቅል መቁረጫና መቅረጫ ማሽን (Tissue Paper Embossing & Rewinding)', spec: 'በሰዓት 100 ኪ.ግ የሚያጣጥፍ', estimatedCostETB: '360,000 ብር' },
      { name: 'የባንድ ሳው መቁረጫ (Band Saw Paper Cutter)', spec: 'የሶፍት ሮሎችን በልክ የሚቆርጥ', estimatedCostETB: '60,000 ብር' },
      { name: 'ማሸጊያ ማሽን (Nylon Packing & Sealing)', spec: 'የፕላስቲክ ማሸጊያ', estimatedCostETB: '35,000 ብር' }
    ],
    rawMaterials: ['ጥሬ የወረቀት ጃምቦ ጥቅል (Virgin Wood Pulp Jumbo Roll 13-17 GSM)', 'የማሸጊያ ፕላስቲኮች (Printed PE Bags)', 'የካርቶን ቱቦዎች'],
    targetMarket: 'ሆቴሎች፣ ሬስቶራንቶች፣ ካፌዎች፣ ሱፐርማርኬቶችና ሆስፒታሎች።',
    stepsToStart: [
      'የጃምቦ ሮል ጥሬ እቃ አቅርቦት ከፋብሪካ ማረጋገጥ',
      'የንፅህና አጠባበቅ ፍቃድ ማሟላት',
      'የድርጅት ሎጎ ያለበት ማሸጊያ በማዘጋጀት ገበያ ማጥለቅለቅ'
    ]
  }
];

