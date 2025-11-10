// Wine and Cheese Pairing Data
const wineData = [
    {
        id: 'wine-1',
        name: 'Pinot Noir',
        type: 'Red Wine - Light to Medium Body',
        pairings: [
            {
                name: 'Brie',
                description: 'Soft, creamy French cheese with a mild, buttery flavor and edible white rind.',
                reason: 'The earthy, fruity notes of Pinot Noir complement Brie\'s creamy texture without overwhelming its delicate flavor. The wine\'s acidity cuts through the richness beautifully.'
            },
            {
                name: 'Gruyère',
                description: 'Swiss cheese with a sweet, slightly salty, nutty flavor that intensifies with age.',
                reason: 'Both originate from cool-climate regions. The wine\'s red fruit flavors enhance Gruyère\'s nutty complexity, while the cheese\'s firm texture stands up to the wine\'s structure.'
            },
            {
                name: 'Camembert',
                description: 'Soft French cheese similar to Brie, with a deeper, more earthy flavor profile.',
                reason: 'The mushroomy, earthy notes in both create a harmonious pairing. The wine\'s silky tannins match the cheese\'s velvety texture perfectly.'
            },
            {
                name: 'Aged Gouda',
                description: 'Dutch cheese with caramel and butterscotch notes, crystalline texture when aged.',
                reason: 'The wine\'s cherry and berry flavors contrast beautifully with the cheese\'s sweet, caramelized notes. Both share a similar level of complexity and depth.'
            },
            {
                name: 'Comte',
                description: 'French mountain cheese with flavors ranging from nutty to fruity depending on age.',
                reason: 'Classic French pairing where the wine\'s elegance matches the cheese\'s refined character. The fruity notes in both create excellent flavor harmony.'
            }
        ]
    },
    {
        id: 'wine-2',
        name: 'Cabernet Sauvignon',
        type: 'Red Wine - Full Body',
        pairings: [
            {
                name: 'Aged Cheddar',
                description: 'Sharp, crumbly English cheese with intense, tangy flavors that develop with age.',
                reason: 'The wine\'s bold tannins and dark fruit flavors stand up to the cheese\'s sharp intensity. Both are powerful and benefit from aging, creating a robust pairing.'
            },
            {
                name: 'Manchego',
                description: 'Spanish sheep\'s milk cheese with a firm texture and nutty, slightly sweet flavor.',
                reason: 'The wine\'s structure and tannins complement the cheese\'s firm texture. The fruity wine notes enhance Manchego\'s nutty character without competition.'
            },
            {
                name: 'Parmigiano-Reggiano',
                description: 'Italian hard cheese with crystalline texture, nutty and savory umami flavors.',
                reason: 'The wine\'s bold character matches the cheese\'s intensity. The salty, umami qualities of Parmigiano enhance the wine\'s fruit flavors through contrast.'
            },
            {
                name: 'Pecorino Romano',
                description: 'Sharp Italian sheep\'s milk cheese with a salty, tangy flavor profile.',
                reason: 'The wine\'s robust tannins and dark fruit balance the cheese\'s sharp saltiness. Both are assertive and create a powerful flavor combination.'
            },
            {
                name: 'Gouda (Young)',
                description: 'Mild Dutch cheese with a smooth, creamy texture and subtle nutty flavor.',
                reason: 'The milder young Gouda provides a creamy backdrop that smooths the wine\'s tannins while allowing its fruit flavors to shine through.'
            }
        ]
    },
    {
        id: 'wine-3',
        name: 'Chardonnay',
        type: 'White Wine - Full Body',
        pairings: [
            {
                name: 'Brie',
                description: 'Soft, creamy French cheese with a mild, buttery flavor and edible white rind.',
                reason: 'Especially oaked Chardonnay matches Brie\'s buttery richness. The wine\'s creamy texture mirrors the cheese, creating a luxurious mouthfeel.'
            },
            {
                name: 'Camembert',
                description: 'Soft French cheese similar to Brie, with a deeper, more earthy flavor profile.',
                reason: 'The wine\'s richness and subtle oak complement the cheese\'s earthy complexity. Both share a similar weight and creamy texture.'
            },
            {
                name: 'Gruyère',
                description: 'Swiss cheese with a sweet, slightly salty, nutty flavor that intensifies with age.',
                reason: 'The wine\'s buttery notes enhance Gruyère\'s nutty flavors. The cheese\'s sweetness balances the wine\'s oak, creating a well-rounded pairing.'
            },
            {
                name: 'Havarti',
                description: 'Danish cheese with a buttery, slightly sweet flavor and creamy, supple texture.',
                reason: 'Both share buttery characteristics that create harmony. The cheese\'s mild flavor allows the wine\'s complexity to shine through.'
            },
            {
                name: 'Monterey Jack',
                description: 'American cheese with a mild, buttery flavor and smooth, creamy texture.',
                reason: 'The wine\'s richness complements the cheese\'s creamy simplicity. The pairing highlights the buttery qualities in both without overwhelming the palate.'
            }
        ]
    },
    {
        id: 'wine-4',
        name: 'Sauvignon Blanc',
        type: 'White Wine - Light to Medium Body',
        pairings: [
            {
                name: 'Goat Cheese',
                description: 'Tangy, fresh cheese with a bright, acidic flavor and smooth, creamy texture.',
                reason: 'Classic pairing where the wine\'s high acidity matches the cheese\'s tanginess. Both share bright, fresh characteristics that enhance each other.'
            },
            {
                name: 'Feta',
                description: 'Greek cheese with a crumbly texture and salty, tangy flavor profile.',
                reason: 'The wine\'s crisp acidity cuts through the cheese\'s saltiness. The herbal notes in the wine complement Mediterranean flavors in the cheese.'
            },
            {
                name: 'Mozzarella',
                description: 'Italian fresh cheese with a mild, milky flavor and soft, elastic texture.',
                reason: 'The wine\'s brightness and acidity enhance the cheese\'s fresh, delicate flavors. Neither overpowers the other, creating a refreshing combination.'
            },
            {
                name: 'Manchego (Young)',
                description: 'Younger Spanish sheep\'s milk cheese with a softer texture and milder flavor.',
                reason: 'The wine\'s citrus and herbaceous notes complement the cheese\'s mild nuttiness. The pairing is fresh and balanced without being too intense.'
            },
            {
                name: 'Halloumi',
                description: 'Cypriot cheese with a salty flavor and unique squeaky texture, often grilled.',
                reason: 'The wine\'s acidity balances the cheese\'s saltiness. When grilled, the cheese\'s caramelized exterior creates interesting contrast with the wine\'s freshness.'
            }
        ]
    },
    {
        id: 'wine-5',
        name: 'Merlot',
        type: 'Red Wine - Medium to Full Body',
        pairings: [
            {
                name: 'Aged Cheddar',
                description: 'Sharp, crumbly English cheese with intense, tangy flavors that develop with age.',
                reason: 'The wine\'s smooth, plummy flavors complement the cheese\'s sharpness. The softer tannins make this an approachable, crowd-pleasing combination.'
            },
            {
                name: 'Gouda (Young)',
                description: 'Mild Dutch cheese with a smooth, creamy texture and subtle nutty flavor.',
                reason: 'The wine\'s softness matches the cheese\'s creamy character. Both are mellow and balanced, creating an easy-drinking pairing.'
            },
            {
                name: 'Comte',
                description: 'French mountain cheese with flavors ranging from nutty to fruity depending on age.',
                reason: 'The wine\'s plum and cherry notes enhance the cheese\'s fruity characteristics. Both share a refined elegance that creates harmony.'
            },
            {
                name: 'Fontina',
                description: 'Italian cheese with a mild, nutty flavor and excellent melting qualities.',
                reason: 'The wine\'s soft tannins complement the cheese\'s smooth texture. The nutty, earthy flavors in both create a cohesive pairing.'
            },
            {
                name: 'Swiss',
                description: 'Mild, slightly sweet cheese with characteristic holes and nutty undertones.',
                reason: 'The wine\'s fruit-forward character balances the cheese\'s subtle sweetness. Neither dominates, making it a versatile, food-friendly combination.'
            }
        ]
    },
    {
        id: 'wine-6',
        name: 'Champagne',
        type: 'Sparkling Wine',
        pairings: [
            {
                name: 'Brie',
                description: 'Soft, creamy French cheese with a mild, buttery flavor and edible white rind.',
                reason: 'The wine\'s bubbles and acidity cut through the cheese\'s richness. Classic French pairing where the wine cleanses the palate between bites.'
            },
            {
                name: 'Parmigiano-Reggiano',
                description: 'Italian hard cheese with crystalline texture, nutty and savory umami flavors.',
                reason: 'The wine\'s acidity and bubbles refresh the palate against the cheese\'s intense, salty character. The contrast creates an exciting, luxurious pairing.'
            },
            {
                name: 'Aged Gouda',
                description: 'Dutch cheese with caramel and butterscotch notes, crystalline texture when aged.',
                reason: 'The wine\'s toasty, yeasty notes complement the cheese\'s caramelized flavors. Both share complexity and depth developed through aging.'
            },
            {
                name: 'Triple Cream Brie',
                description: 'Ultra-rich French cheese with extra cream added, resulting in luxurious texture.',
                reason: 'The wine\'s high acidity and effervescence balance the cheese\'s decadent richness. A special occasion pairing that feels indulgent yet balanced.'
            },
            {
                name: 'Camembert',
                description: 'Soft French cheese similar to Brie, with a deeper, more earthy flavor profile.',
                reason: 'The wine\'s elegance matches the cheese\'s refined character. The bubbles prevent the rich cheese from becoming heavy on the palate.'
            }
        ]
    },
    {
        id: 'wine-7',
        name: 'Riesling',
        type: 'White Wine - Light to Medium Body, Off-Dry to Sweet',
        pairings: [
            {
                name: 'Blue Cheese',
                description: 'Strong cheese with blue-green veins of mold, sharp, salty, and pungent flavors.',
                reason: 'The wine\'s sweetness balances the cheese\'s intense saltiness and pungency. The acidity cuts through the richness, creating a classic sweet-savory combination.'
            },
            {
                name: 'Aged Cheddar',
                description: 'Sharp, crumbly English cheese with intense, tangy flavors that develop with age.',
                reason: 'The wine\'s touch of sweetness softens the cheese\'s sharp bite. The fruity, floral notes add complexity to the robust cheddar.'
            },
            {
                name: 'Muenster',
                description: 'American cheese with a mild, buttery flavor and smooth, creamy texture.',
                reason: 'The wine\'s fruity character enhances the cheese\'s mild, buttery notes. The pairing is approachable and highlights the wine\'s delicate aromatics.'
            },
            {
                name: 'Washed-Rind Cheese',
                description: 'Strong-smelling cheese with a pungent aroma but often milder, meaty flavor.',
                reason: 'The wine\'s sweetness and acidity balance the cheese\'s intensity. The aromatic wine complements the cheese\'s complex, funky character.'
            },
            {
                name: 'Gruyère',
                description: 'Swiss cheese with a sweet, slightly salty, nutty flavor that intensifies with age.',
                reason: 'The wine\'s hint of sweetness brings out the cheese\'s natural sweetness. Both share elegant complexity that creates a refined pairing.'
            }
        ]
    },
    {
        id: 'wine-8',
        name: 'Syrah/Shiraz',
        type: 'Red Wine - Full Body',
        pairings: [
            {
                name: 'Aged Cheddar',
                description: 'Sharp, crumbly English cheese with intense, tangy flavors that develop with age.',
                reason: 'The wine\'s bold, peppery character stands up to the cheese\'s sharpness. The dark fruit and spice notes complement the cheese\'s intensity.'
            },
            {
                name: 'Manchego',
                description: 'Spanish sheep\'s milk cheese with a firm texture and nutty, slightly sweet flavor.',
                reason: 'The wine\'s robust character matches the cheese\'s firm texture and nutty depth. Both are bold and flavorful without being overwhelming.'
            },
            {
                name: 'Smoked Gouda',
                description: 'Dutch cheese with added smoky flavor, caramel notes, and creamy texture.',
                reason: 'The wine\'s smoky, meaty notes mirror the cheese\'s smokiness. The pairing is bold and creates a barbecue-like flavor experience.'
            },
            {
                name: 'Pecorino Romano',
                description: 'Sharp Italian sheep\'s milk cheese with a salty, tangy flavor profile.',
                reason: 'The wine\'s powerful tannins and spice complement the cheese\'s sharp, salty intensity. Both are assertive and create a memorable pairing.'
            },
            {
                name: 'Blue Cheese',
                description: 'Strong cheese with blue-green veins of mold, sharp, salty, and pungent flavors.',
                reason: 'The wine\'s full body and dark fruit balance the cheese\'s pungency. The bold flavors in both create an intense, sophisticated pairing.'
            }
        ]
    },
    {
        id: 'wine-9',
        name: 'Prosecco',
        type: 'Sparkling Wine - Light Body',
        pairings: [
            {
                name: 'Mozzarella',
                description: 'Italian fresh cheese with a mild, milky flavor and soft, elastic texture.',
                reason: 'Italian pairing where the wine\'s light bubbles and acidity enhance the cheese\'s fresh, delicate character. Perfect for appetizers.'
            },
            {
                name: 'Ricotta',
                description: 'Soft Italian whey cheese with a mild, slightly sweet flavor and light texture.',
                reason: 'The wine\'s crisp, fruity character complements the cheese\'s light sweetness. Both are delicate and refreshing together.'
            },
            {
                name: 'Goat Cheese',
                description: 'Tangy, fresh cheese with a bright, acidic flavor and smooth, creamy texture.',
                reason: 'The wine\'s acidity matches the cheese\'s tanginess. The light, effervescent wine refreshes the palate between creamy bites.'
            },
            {
                name: 'Havarti',
                description: 'Danish cheese with a buttery, slightly sweet flavor and creamy, supple texture.',
                reason: 'The wine\'s light, fruity character balances the cheese\'s creaminess. The bubbles prevent the richness from becoming heavy.'
            },
            {
                name: 'Fontina',
                description: 'Italian cheese with a mild, nutty flavor and excellent melting qualities.',
                reason: 'Both are approachable and food-friendly. The wine\'s freshness enhances the cheese\'s mild, nutty character without overwhelming it.'
            }
        ]
    },
    {
        id: 'wine-10',
        name: 'Pinot Grigio',
        type: 'White Wine - Light Body',
        pairings: [
            {
                name: 'Mozzarella',
                description: 'Italian fresh cheese with a mild, milky flavor and soft, elastic texture.',
                reason: 'Classic Italian combination where both are light and fresh. The wine\'s crisp acidity enhances the cheese\'s delicate, milky flavors.'
            },
            {
                name: 'Ricotta',
                description: 'Soft Italian whey cheese with a mild, slightly sweet flavor and light texture.',
                reason: 'Both are subtle and delicate, allowing each other to shine. The wine\'s acidity brightens the cheese\'s mild sweetness.'
            },
            {
                name: 'Feta',
                description: 'Greek cheese with a crumbly texture and salty, tangy flavor profile.',
                reason: 'The wine\'s crisp acidity balances the cheese\'s saltiness. The light-bodied wine doesn\'t overpower the cheese\'s tangy character.'
            },
            {
                name: 'Goat Cheese',
                description: 'Tangy, fresh cheese with a bright, acidic flavor and smooth, creamy texture.',
                reason: 'The wine\'s mineral notes complement the cheese\'s tanginess. Both are fresh and bright, creating a clean, palate-cleansing pairing.'
            },
            {
                name: 'Swiss',
                description: 'Mild, slightly sweet cheese with characteristic holes and nutty undertones.',
                reason: 'The wine\'s light character allows the cheese\'s subtle flavors to emerge. Neither overpowers, making it an easy, everyday pairing.'
            }
        ]
    },
    {
        id: 'wine-11',
        name: 'Malbec',
        type: 'Red Wine - Full Body',
        pairings: [
            {
                name: 'Aged Cheddar',
                description: 'Sharp, crumbly English cheese with intense, tangy flavors that develop with age.',
                reason: 'The wine\'s bold, fruity character matches the cheese\'s sharp intensity. The robust tannins stand up to the cheese\'s powerful flavor.'
            },
            {
                name: 'Blue Cheese',
                description: 'Strong cheese with blue-green veins of mold, sharp, salty, and pungent flavors.',
                reason: 'The wine\'s dark fruit and full body balance the cheese\'s pungency. Both are intense and create a powerful, memorable combination.'
            },
            {
                name: 'Manchego',
                description: 'Spanish sheep\'s milk cheese with a firm texture and nutty, slightly sweet flavor.',
                reason: 'The wine\'s concentrated fruit flavors complement the cheese\'s nutty depth. Both are rich and full-flavored without being harsh.'
            },
            {
                name: 'Smoked Gouda',
                description: 'Dutch cheese with added smoky flavor, caramel notes, and creamy texture.',
                reason: 'The wine\'s bold character enhances the cheese\'s smoky, caramelized notes. The pairing is rich and satisfying with deep, complex flavors.'
            },
            {
                name: 'Parmigiano-Reggiano',
                description: 'Italian hard cheese with crystalline texture, nutty and savory umami flavors.',
                reason: 'The wine\'s robust structure matches the cheese\'s intense umami character. The fruity wine provides contrast to the savory, salty cheese.'
            }
        ]
    },
    {
        id: 'wine-12',
        name: 'Rosé',
        type: 'Rosé Wine - Light to Medium Body',
        pairings: [
            {
                name: 'Goat Cheese',
                description: 'Tangy, fresh cheese with a bright, acidic flavor and smooth, creamy texture.',
                reason: 'The wine\'s acidity and fresh berry flavors complement the cheese\'s tanginess. Both are bright and refreshing together.'
            },
            {
                name: 'Feta',
                description: 'Greek cheese with a crumbly texture and salty, tangy flavor profile.',
                reason: 'The wine\'s crisp character balances the cheese\'s saltiness. Perfect for summer dining with Mediterranean influences.'
            },
            {
                name: 'Brie',
                description: 'Soft, creamy French cheese with a mild, buttery flavor and edible white rind.',
                reason: 'The wine\'s acidity cuts through the cheese\'s richness while the fruit notes add complexity. A versatile, crowd-pleasing pairing.'
            },
            {
                name: 'Mozzarella',
                description: 'Italian fresh cheese with a mild, milky flavor and soft, elastic texture.',
                reason: 'Both are light and refreshing. The wine\'s berry notes enhance the cheese\'s mild, milky flavors without overwhelming them.'
            },
            {
                name: 'Havarti',
                description: 'Danish cheese with a buttery, slightly sweet flavor and creamy, supple texture.',
                reason: 'The wine\'s versatility matches the cheese\'s approachable character. The fruit notes complement the cheese\'s buttery, mild sweetness.'
            }
        ]
    },
    {
        id: 'wine-13',
        name: 'Zinfandel',
        type: 'Red Wine - Full Body',
        pairings: [
            {
                name: 'Aged Cheddar',
                description: 'Sharp, crumbly English cheese with intense, tangy flavors that develop with age.',
                reason: 'The wine\'s bold, jammy fruit stands up to the cheese\'s sharpness. Both are intense and American-friendly, creating a robust pairing.'
            },
            {
                name: 'Smoked Gouda',
                description: 'Dutch cheese with added smoky flavor, caramel notes, and creamy texture.',
                reason: 'The wine\'s spicy, smoky notes mirror the cheese\'s smokiness. The bold flavors create a barbecue-inspired pairing.'
            },
            {
                name: 'Blue Cheese',
                description: 'Strong cheese with blue-green veins of mold, sharp, salty, and pungent flavors.',
                reason: 'The wine\'s fruit-forward character balances the cheese\'s pungency. The bold wine can handle the cheese\'s intensity.'
            },
            {
                name: 'Monterey Jack (Pepper)',
                description: 'American cheese with added jalapeños, creating spicy, creamy, and mild heat.',
                reason: 'The wine\'s fruit and spice complement the cheese\'s heat. Both are bold and flavorful, creating an American-style pairing.'
            },
            {
                name: 'Parmigiano-Reggiano',
                description: 'Italian hard cheese with crystalline texture, nutty and savory umami flavors.',
                reason: 'The wine\'s powerful fruit and spice stand up to the cheese\'s intense umami. The combination is bold and satisfying.'
            }
        ]
    },
    {
        id: 'wine-14',
        name: 'Bordeaux',
        type: 'Red Wine - Full Body (Blend)',
        pairings: [
            {
                name: 'Aged Cheddar',
                description: 'Sharp, crumbly English cheese with intense, tangy flavors that develop with age.',
                reason: 'The wine\'s complexity and structure match the cheese\'s sharp intensity. Both benefit from aging and create a sophisticated pairing.'
            },
            {
                name: 'Comte',
                description: 'French mountain cheese with flavors ranging from nutty to fruity depending on age.',
                reason: 'Classic French pairing where both showcase terroir and aging potential. The wine\'s elegance complements the cheese\'s refined complexity.'
            },
            {
                name: 'Manchego',
                description: 'Spanish sheep\'s milk cheese with a firm texture and nutty, slightly sweet flavor.',
                reason: 'The wine\'s structured tannins match the cheese\'s firm texture. Both are complex and refined, creating an Old World pairing.'
            },
            {
                name: 'Parmigiano-Reggiano',
                description: 'Italian hard cheese with crystalline texture, nutty and savory umami flavors.',
                reason: 'The wine\'s bold structure stands up to the cheese\'s intensity. The savory cheese enhances the wine\'s complex fruit flavors.'
            },
            {
                name: 'Gruyère',
                description: 'Swiss cheese with a sweet, slightly salty, nutty flavor that intensifies with age.',
                reason: 'Both are sophisticated and age-worthy. The wine\'s complexity matches the cheese\'s nuanced, nutty character.'
            }
        ]
    },
    {
        id: 'wine-15',
        name: 'Port',
        type: 'Fortified Wine - Sweet',
        pairings: [
            {
                name: 'Blue Cheese',
                description: 'Strong cheese with blue-green veins of mold, sharp, salty, and pungent flavors.',
                reason: 'Classic pairing where the wine\'s sweetness balances the cheese\'s saltiness and pungency. The rich wine matches the cheese\'s intensity perfectly.'
            },
            {
                name: 'Aged Cheddar',
                description: 'Sharp, crumbly English cheese with intense, tangy flavors that develop with age.',
                reason: 'The wine\'s sweetness softens the cheese\'s sharp bite. The combination is traditional for dessert courses in British dining.'
            },
            {
                name: 'Stilton',
                description: 'English blue cheese with a rich, creamy texture and complex, tangy blue flavor.',
                reason: 'The most classic of all wine and cheese pairings. The wine\'s sweetness and richness perfectly balance the cheese\'s salty, tangy intensity.'
            },
            {
                name: 'Aged Gouda',
                description: 'Dutch cheese with caramel and butterscotch notes, crystalline texture when aged.',
                reason: 'The wine\'s dark fruit and sweetness complement the cheese\'s caramelized notes. Both are rich and complex, creating a dessert-like pairing.'
            },
            {
                name: 'Parmigiano-Reggiano',
                description: 'Italian hard cheese with crystalline texture, nutty and savory umami flavors.',
                reason: 'Italian tradition of pairing Port with Parmigiano. The wine\'s sweetness creates interesting contrast with the cheese\'s savory, nutty character.'
            }
        ]
    },
    {
        id: 'wine-16',
        name: 'Chianti',
        type: 'Red Wine - Medium Body',
        pairings: [
            {
                name: 'Parmigiano-Reggiano',
                description: 'Italian hard cheese with crystalline texture, nutty and savory umami flavors.',
                reason: 'Classic Italian pairing from the same region. The wine\'s acidity and cherry notes enhance the cheese\'s nutty, savory character beautifully.'
            },
            {
                name: 'Pecorino Romano',
                description: 'Sharp Italian sheep\'s milk cheese with a salty, tangy flavor profile.',
                reason: 'Traditional Tuscan combination. The wine\'s bright acidity balances the cheese\'s sharp saltiness, creating authentic Italian flavors.'
            },
            {
                name: 'Fontina',
                description: 'Italian cheese with a mild, nutty flavor and excellent melting qualities.',
                reason: 'The wine\'s cherry and herb notes complement the cheese\'s earthy, nutty character. Both are food-friendly Italian classics.'
            },
            {
                name: 'Aged Cheddar',
                description: 'Sharp, crumbly English cheese with intense, tangy flavors that develop with age.',
                reason: 'The wine\'s acidity and tannins stand up to the cheese\'s sharpness. The cherry flavors add brightness to the bold cheese.'
            },
            {
                name: 'Manchego',
                description: 'Spanish sheep\'s milk cheese with a firm texture and nutty, slightly sweet flavor.',
                reason: 'The wine\'s structure matches the cheese\'s firm texture. The fruit notes enhance the cheese\'s nutty, slightly sweet profile.'
            }
        ]
    },
    {
        id: 'wine-17',
        name: 'Gewürztraminer',
        type: 'White Wine - Full Body, Aromatic',
        pairings: [
            {
                name: 'Muenster',
                description: 'American cheese with a mild, buttery flavor and smooth, creamy texture.',
                reason: 'The wine\'s aromatic, spicy character complements the cheese\'s mild creaminess. The pairing is exotic yet approachable.'
            },
            {
                name: 'Washed-Rind Cheese',
                description: 'Strong-smelling cheese with a pungent aroma but often milder, meaty flavor.',
                reason: 'The wine\'s bold aromatics and slight sweetness balance the cheese\'s intense, funky character. A sophisticated, adventurous pairing.'
            },
            {
                name: 'Havarti',
                description: 'Danish cheese with a buttery, slightly sweet flavor and creamy, supple texture.',
                reason: 'The wine\'s lychee and rose notes add exotic flair to the cheese\'s buttery simplicity. The pairing is aromatic and elegant.'
            },
            {
                name: 'Fontina',
                description: 'Italian cheese with a mild, nutty flavor and excellent melting qualities.',
                reason: 'The wine\'s spicy, floral character enhances the cheese\'s mild, nutty notes. The combination is rich and aromatic.'
            },
            {
                name: 'Blue Cheese',
                description: 'Strong cheese with blue-green veins of mold, sharp, salty, and pungent flavors.',
                reason: 'The wine\'s sweetness and aromatic intensity balance the cheese\'s pungency. The bold pairing works for adventurous palates.'
            }
        ]
    },
    {
        id: 'wine-18',
        name: 'Beaujolais',
        type: 'Red Wine - Light Body',
        pairings: [
            {
                name: 'Brie',
                description: 'Soft, creamy French cheese with a mild, buttery flavor and edible white rind.',
                reason: 'French pairing where the wine\'s light, fruity character complements the cheese\'s creamy richness. Perfect for casual dining.'
            },
            {
                name: 'Camembert',
                description: 'Soft French cheese similar to Brie, with a deeper, more earthy flavor profile.',
                reason: 'The wine\'s fresh red fruit and low tannins match the cheese\'s creamy, earthy character. Both are approachable and food-friendly.'
            },
            {
                name: 'Goat Cheese',
                description: 'Tangy, fresh cheese with a bright, acidic flavor and smooth, creamy texture.',
                reason: 'The wine\'s bright acidity and berry notes complement the cheese\'s tanginess. The light pairing is refreshing and versatile.'
            },
            {
                name: 'Swiss',
                description: 'Mild, slightly sweet cheese with characteristic holes and nutty undertones.',
                reason: 'The wine\'s fruity character enhances the cheese\'s mild, nutty sweetness. Both are gentle and create an easy-drinking pairing.'
            },
            {
                name: 'Comte',
                description: 'French mountain cheese with flavors ranging from nutty to fruity depending on age.',
                reason: 'French regional pairing. The wine\'s cherry notes complement the cheese\'s fruity characteristics, creating harmony.'
            }
        ]
    }
];

const cheeseData = [
    {
        id: 'cheese-1',
        name: 'Brie',
        type: 'Soft Cheese - Cow\'s Milk',
        pairings: [
            {
                name: 'Champagne',
                description: 'French sparkling wine with fine bubbles, high acidity, and toasty, yeasty notes.',
                reason: 'Classic French pairing where the wine\'s acidity and bubbles cut through the cheese\'s richness. The wine cleanses the palate beautifully.'
            },
            {
                name: 'Pinot Noir',
                description: 'Light to medium-bodied red wine with red fruit, earth, and silky texture.',
                reason: 'The wine\'s earthy, fruity notes complement the cheese\'s creamy texture without overwhelming its delicate flavor.'
            },
            {
                name: 'Chardonnay',
                description: 'Full-bodied white wine with buttery, creamy texture and subtle oak notes.',
                reason: 'The wine\'s buttery richness mirrors the cheese\'s creamy character. Both share luxurious textures that harmonize perfectly.'
            },
            {
                name: 'Beaujolais',
                description: 'Light-bodied red wine with fresh red fruit, low tannins, and bright acidity.',
                reason: 'French pairing where the wine\'s light, fruity character complements the cheese without heaviness. Perfect for casual entertaining.'
            },
            {
                name: 'Rosé',
                description: 'Light to medium-bodied wine with fresh berry flavors and crisp acidity.',
                reason: 'The wine\'s acidity cuts through richness while berry notes add complexity. Versatile and crowd-pleasing combination.'
            }
        ]
    },
    {
        id: 'cheese-2',
        name: 'Aged Cheddar',
        type: 'Hard Cheese - Cow\'s Milk',
        pairings: [
            {
                name: 'Cabernet Sauvignon',
                description: 'Full-bodied red wine with bold tannins, dark fruit, and structured profile.',
                reason: 'The wine\'s bold tannins match the cheese\'s sharp intensity. Both are powerful and benefit from aging.'
            },
            {
                name: 'Port',
                description: 'Sweet fortified wine with rich, dark fruit and concentrated flavors.',
                reason: 'The wine\'s sweetness softens the cheese\'s sharp bite. Traditional British dessert course combination.'
            },
            {
                name: 'Zinfandel',
                description: 'Full-bodied red wine with jammy fruit, spice, and bold character.',
                reason: 'The wine\'s bold, jammy fruit stands up to the cheese\'s sharpness. American-friendly, robust pairing.'
            },
            {
                name: 'Bordeaux',
                description: 'Full-bodied red blend with complex structure, dark fruit, and aging potential.',
                reason: 'The wine\'s complexity and structure match the cheese\'s sharp intensity. Sophisticated pairing for special occasions.'
            },
            {
                name: 'Merlot',
                description: 'Medium to full-bodied red wine with plum flavors and smooth, soft tannins.',
                reason: 'The wine\'s smooth, plummy flavors complement the cheese\'s sharpness with softer tannins for easy drinking.'
            }
        ]
    },
    {
        id: 'cheese-3',
        name: 'Goat Cheese',
        type: 'Fresh Cheese - Goat\'s Milk',
        pairings: [
            {
                name: 'Sauvignon Blanc',
                description: 'Light to medium-bodied white wine with high acidity, citrus, and herbal notes.',
                reason: 'Classic pairing where the wine\'s high acidity matches the cheese\'s tanginess. Both share bright, fresh characteristics.'
            },
            {
                name: 'Rosé',
                description: 'Light to medium-bodied wine with fresh berry flavors and crisp acidity.',
                reason: 'The wine\'s acidity and fresh berry flavors complement the cheese\'s tanginess. Bright and refreshing together.'
            },
            {
                name: 'Pinot Grigio',
                description: 'Light-bodied white wine with crisp acidity, mineral notes, and citrus flavors.',
                reason: 'The wine\'s mineral notes complement the cheese\'s tanginess. Both are fresh and bright, creating clean flavors.'
            },
            {
                name: 'Prosecco',
                description: 'Light-bodied sparkling wine with fresh fruit, crisp acidity, and gentle bubbles.',
                reason: 'The wine\'s acidity matches the cheese\'s tanginess. Light and effervescent, refreshing the palate.'
            },
            {
                name: 'Beaujolais',
                description: 'Light-bodied red wine with fresh red fruit, low tannins, and bright acidity.',
                reason: 'The wine\'s bright acidity and berry notes complement the cheese\'s tanginess. Light and versatile pairing.'
            }
        ]
    },
    {
        id: 'cheese-4',
        name: 'Blue Cheese',
        type: 'Blue Cheese - Cow\'s/Sheep\'s Milk',
        pairings: [
            {
                name: 'Port',
                description: 'Sweet fortified wine with rich, dark fruit and concentrated flavors.',
                reason: 'The most classic pairing. The wine\'s sweetness balances the cheese\'s saltiness and pungency perfectly.'
            },
            {
                name: 'Riesling',
                description: 'Light to medium-bodied white wine with floral aromas, acidity, and touch of sweetness.',
                reason: 'The wine\'s sweetness balances the cheese\'s intense saltiness. The acidity cuts through richness beautifully.'
            },
            {
                name: 'Syrah/Shiraz',
                description: 'Full-bodied red wine with dark fruit, pepper, smoke, and bold tannins.',
                reason: 'The wine\'s full body and dark fruit balance the cheese\'s pungency. Bold flavors create intense pairing.'
            },
            {
                name: 'Malbec',
                description: 'Full-bodied red wine with dark, concentrated fruit and robust tannins.',
                reason: 'The wine\'s dark fruit and full body balance the cheese\'s pungency. Both are intense and memorable.'
            },
            {
                name: 'Zinfandel',
                description: 'Full-bodied red wine with jammy fruit, spice, and bold character.',
                reason: 'The wine\'s fruit-forward character balances the cheese\'s pungency. Bold wine handles the cheese\'s intensity.'
            }
        ]
    },
    {
        id: 'cheese-5',
        name: 'Manchego',
        type: 'Hard Cheese - Sheep\'s Milk',
        pairings: [
            {
                name: 'Cabernet Sauvignon',
                description: 'Full-bodied red wine with bold tannins, dark fruit, and structured profile.',
                reason: 'The wine\'s structure and tannins complement the cheese\'s firm texture. Fruity notes enhance nutty character.'
            },
            {
                name: 'Syrah/Shiraz',
                description: 'Full-bodied red wine with dark fruit, pepper, smoke, and bold tannins.',
                reason: 'The wine\'s robust character matches the cheese\'s firm texture and nutty depth. Bold and flavorful pairing.'
            },
            {
                name: 'Bordeaux',
                description: 'Full-bodied red blend with complex structure, dark fruit, and aging potential.',
                reason: 'The wine\'s structured tannins match the cheese\'s firm texture. Complex Old World pairing.'
            },
            {
                name: 'Malbec',
                description: 'Full-bodied red wine with dark, concentrated fruit and robust tannins.',
                reason: 'The wine\'s concentrated fruit flavors complement the cheese\'s nutty depth. Rich and full-flavored.'
            },
            {
                name: 'Chianti',
                description: 'Medium-bodied red wine with bright acidity, cherry fruit, and herbal notes.',
                reason: 'The wine\'s structure matches the cheese\'s firm texture. Fruit notes enhance the nutty, sweet profile.'
            }
        ]
    },
    {
        id: 'cheese-6',
        name: 'Parmigiano-Reggiano',
        type: 'Hard Cheese - Cow\'s Milk',
        pairings: [
            {
                name: 'Chianti',
                description: 'Medium-bodied red wine with bright acidity, cherry fruit, and herbal notes.',
                reason: 'Classic Italian regional pairing. The wine\'s acidity and cherry notes enhance the cheese\'s nutty, savory character.'
            },
            {
                name: 'Champagne',
                description: 'French sparkling wine with fine bubbles, high acidity, and toasty, yeasty notes.',
                reason: 'The wine\'s acidity and bubbles refresh against the cheese\'s intensity. Luxurious contrast pairing.'
            },
            {
                name: 'Cabernet Sauvignon',
                description: 'Full-bodied red wine with bold tannins, dark fruit, and structured profile.',
                reason: 'The wine\'s bold character matches the cheese\'s intensity. Salty umami enhances fruit flavors through contrast.'
            },
            {
                name: 'Port',
                description: 'Sweet fortified wine with rich, dark fruit and concentrated flavors.',
                reason: 'Italian tradition of pairing Port with Parmigiano. Sweetness creates interesting contrast with savory, nutty cheese.'
            },
            {
                name: 'Bordeaux',
                description: 'Full-bodied red blend with complex structure, dark fruit, and aging potential.',
                reason: 'The wine\'s bold structure stands up to the cheese\'s intensity. Savory cheese enhances complex fruit flavors.'
            }
        ]
    },
    {
        id: 'cheese-7',
        name: 'Gruyère',
        type: 'Hard Cheese - Cow\'s Milk',
        pairings: [
            {
                name: 'Pinot Noir',
                description: 'Light to medium-bodied red wine with red fruit, earth, and silky texture.',
                reason: 'Both from cool-climate regions. The wine\'s red fruit enhances the cheese\'s nutty complexity beautifully.'
            },
            {
                name: 'Chardonnay',
                description: 'Full-bodied white wine with buttery, creamy texture and subtle oak notes.',
                reason: 'The wine\'s buttery notes enhance the cheese\'s nutty flavors. The sweetness balances the wine\'s oak.'
            },
            {
                name: 'Riesling',
                description: 'Light to medium-bodied white wine with floral aromas, acidity, and touch of sweetness.',
                reason: 'The wine\'s hint of sweetness brings out the cheese\'s natural sweetness. Elegant complexity in both.'
            },
            {
                name: 'Bordeaux',
                description: 'Full-bodied red blend with complex structure, dark fruit, and aging potential.',
                reason: 'Both are sophisticated and age-worthy. The wine\'s complexity matches the cheese\'s nuanced, nutty character.'
            },
            {
                name: 'Merlot',
                description: 'Medium to full-bodied red wine with plum flavors and smooth, soft tannins.',
                reason: 'The wine\'s plum and cherry notes enhance the cheese\'s fruity characteristics. Refined elegance in both.'
            }
        ]
    },
    {
        id: 'cheese-8',
        name: 'Camembert',
        type: 'Soft Cheese - Cow\'s Milk',
        pairings: [
            {
                name: 'Pinot Noir',
                description: 'Light to medium-bodied red wine with red fruit, earth, and silky texture.',
                reason: 'The mushroomy, earthy notes in both create harmony. The wine\'s silky tannins match the cheese\'s velvety texture.'
            },
            {
                name: 'Champagne',
                description: 'French sparkling wine with fine bubbles, high acidity, and toasty, yeasty notes.',
                reason: 'The wine\'s elegance matches the cheese\'s refined character. Bubbles prevent richness from becoming heavy.'
            },
            {
                name: 'Chardonnay',
                description: 'Full-bodied white wine with buttery, creamy texture and subtle oak notes.',
                reason: 'The wine\'s richness and subtle oak complement the cheese\'s earthy complexity. Similar weight and creamy texture.'
            },
            {
                name: 'Beaujolais',
                description: 'Light-bodied red wine with fresh red fruit, low tannins, and bright acidity.',
                reason: 'The wine\'s fresh red fruit and low tannins match the cheese\'s creamy, earthy character. Approachable and food-friendly.'
            },
            {
                name: 'Rosé',
                description: 'Light to medium-bodied wine with fresh berry flavors and crisp acidity.',
                reason: 'The wine\'s acidity cuts through richness while fruit notes add complexity. Versatile, crowd-pleasing pairing.'
            }
        ]
    },
    {
        id: 'cheese-9',
        name: 'Mozzarella',
        type: 'Fresh Cheese - Cow\'s Milk',
        pairings: [
            {
                name: 'Pinot Grigio',
                description: 'Light-bodied white wine with crisp acidity, mineral notes, and citrus flavors.',
                reason: 'Classic Italian combination where both are light and fresh. Crisp acidity enhances delicate, milky flavors.'
            },
            {
                name: 'Prosecco',
                description: 'Light-bodied sparkling wine with fresh fruit, crisp acidity, and gentle bubbles.',
                reason: 'Italian pairing where light bubbles and acidity enhance the cheese\'s fresh, delicate character.'
            },
            {
                name: 'Sauvignon Blanc',
                description: 'Light to medium-bodied white wine with high acidity, citrus, and herbal notes.',
                reason: 'The wine\'s brightness and acidity enhance the cheese\'s fresh, delicate flavors. Neither overpowers the other.'
            },
            {
                name: 'Rosé',
                description: 'Light to medium-bodied wine with fresh berry flavors and crisp acidity.',
                reason: 'Both are light and refreshing. The wine\'s berry notes enhance the cheese\'s mild, milky flavors.'
            },
            {
                name: 'Beaujolais',
                description: 'Light-bodied red wine with fresh red fruit, low tannins, and bright acidity.',
                reason: 'The wine\'s light character and fresh fruit complement the cheese\'s delicate nature. Easy, everyday pairing.'
            }
        ]
    },
    {
        id: 'cheese-10',
        name: 'Feta',
        type: 'Brined Cheese - Sheep\'s/Goat\'s Milk',
        pairings: [
            {
                name: 'Sauvignon Blanc',
                description: 'Light to medium-bodied white wine with high acidity, citrus, and herbal notes.',
                reason: 'The wine\'s crisp acidity cuts through the cheese\'s saltiness. Herbal notes complement Mediterranean flavors.'
            },
            {
                name: 'Rosé',
                description: 'Light to medium-bodied wine with fresh berry flavors and crisp acidity.',
                reason: 'The wine\'s crisp character balances the cheese\'s saltiness. Perfect for summer dining with Mediterranean influences.'
            },
            {
                name: 'Pinot Grigio',
                description: 'Light-bodied white wine with crisp acidity, mineral notes, and citrus flavors.',
                reason: 'The wine\'s crisp acidity balances the cheese\'s saltiness. Light-bodied wine doesn\'t overpower tangy character.'
            },
            {
                name: 'Prosecco',
                description: 'Light-bodied sparkling wine with fresh fruit, crisp acidity, and gentle bubbles.',
                reason: 'The wine\'s acidity and bubbles refresh the palate against the cheese\'s salty, tangy character.'
            },
            {
                name: 'Beaujolais',
                description: 'Light-bodied red wine with fresh red fruit, low tannins, and bright acidity.',
                reason: 'The wine\'s bright acidity balances the cheese\'s saltiness. Light red works surprisingly well with brined cheese.'
            }
        ]
    },
    {
        id: 'cheese-11',
        name: 'Aged Gouda',
        type: 'Hard Cheese - Cow\'s Milk',
        pairings: [
            {
                name: 'Pinot Noir',
                description: 'Light to medium-bodied red wine with red fruit, earth, and silky texture.',
                reason: 'The wine\'s cherry and berry flavors contrast beautifully with the cheese\'s sweet, caramelized notes. Similar complexity.'
            },
            {
                name: 'Champagne',
                description: 'French sparkling wine with fine bubbles, high acidity, and toasty, yeasty notes.',
                reason: 'The wine\'s toasty, yeasty notes complement the cheese\'s caramelized flavors. Both share complexity from aging.'
            },
            {
                name: 'Port',
                description: 'Sweet fortified wine with rich, dark fruit and concentrated flavors.',
                reason: 'The wine\'s dark fruit and sweetness complement the cheese\'s caramelized notes. Rich, dessert-like pairing.'
            },
            {
                name: 'Malbec',
                description: 'Full-bodied red wine with dark, concentrated fruit and robust tannins.',
                reason: 'The wine\'s bold character enhances the cheese\'s smoky, caramelized notes. Rich and satisfying with deep flavors.'
            },
            {
                name: 'Bordeaux',
                description: 'Full-bodied red blend with complex structure, dark fruit, and aging potential.',
                reason: 'Both develop complexity with aging. The wine\'s structure complements the cheese\'s caramelized, crystalline character.'
            }
        ]
    },
    {
        id: 'cheese-12',
        name: 'Havarti',
        type: 'Semi-Soft Cheese - Cow\'s Milk',
        pairings: [
            {
                name: 'Chardonnay',
                description: 'Full-bodied white wine with buttery, creamy texture and subtle oak notes.',
                reason: 'Both share buttery characteristics that create harmony. The cheese\'s mild flavor allows the wine\'s complexity to shine.'
            },
            {
                name: 'Rosé',
                description: 'Light to medium-bodied wine with fresh berry flavors and crisp acidity.',
                reason: 'The wine\'s versatility matches the cheese\'s approachable character. Fruit notes complement buttery, mild sweetness.'
            },
            {
                name: 'Prosecco',
                description: 'Light-bodied sparkling wine with fresh fruit, crisp acidity, and gentle bubbles.',
                reason: 'The wine\'s light, fruity character balances the cheese\'s creaminess. Bubbles prevent richness from becoming heavy.'
            },
            {
                name: 'Gewürztraminer',
                description: 'Full-bodied aromatic white wine with lychee, rose, and spicy notes.',
                reason: 'The wine\'s lychee and rose notes add exotic flair to the cheese\'s buttery simplicity. Aromatic and elegant.'
            },
            {
                name: 'Pinot Grigio',
                description: 'Light-bodied white wine with crisp acidity, mineral notes, and citrus flavors.',
                reason: 'The wine\'s light acidity enhances the cheese\'s creamy character without overwhelming its mild flavor.'
            }
        ]
    },
    {
        id: 'cheese-13',
        name: 'Pecorino Romano',
        type: 'Hard Cheese - Sheep\'s Milk',
        pairings: [
            {
                name: 'Chianti',
                description: 'Medium-bodied red wine with bright acidity, cherry fruit, and herbal notes.',
                reason: 'Traditional Tuscan combination. The wine\'s bright acidity balances the cheese\'s sharp saltiness perfectly.'
            },
            {
                name: 'Cabernet Sauvignon',
                description: 'Full-bodied red wine with bold tannins, dark fruit, and structured profile.',
                reason: 'The wine\'s robust tannins and dark fruit balance the cheese\'s sharp saltiness. Both are assertive and powerful.'
            },
            {
                name: 'Syrah/Shiraz',
                description: 'Full-bodied red wine with dark fruit, pepper, smoke, and bold tannins.',
                reason: 'The wine\'s powerful tannins and spice complement the cheese\'s sharp, salty intensity. Bold and memorable.'
            },
            {
                name: 'Malbec',
                description: 'Full-bodied red wine with dark, concentrated fruit and robust tannins.',
                reason: 'The wine\'s dark fruit provides contrast to the cheese\'s sharp, salty character. Both are intense and flavorful.'
            },
            {
                name: 'Bordeaux',
                description: 'Full-bodied red blend with complex structure, dark fruit, and aging potential.',
                reason: 'The wine\'s complex structure balances the cheese\'s intense, salty character. Sophisticated pairing for special occasions.'
            }
        ]
    },
    {
        id: 'cheese-14',
        name: 'Fontina',
        type: 'Semi-Soft Cheese - Cow\'s Milk',
        pairings: [
            {
                name: 'Merlot',
                description: 'Medium to full-bodied red wine with plum flavors and smooth, soft tannins.',
                reason: 'The wine\'s soft tannins complement the cheese\'s smooth texture. Nutty, earthy flavors in both create cohesion.'
            },
            {
                name: 'Chianti',
                description: 'Medium-bodied red wine with bright acidity, cherry fruit, and herbal notes.',
                reason: 'The wine\'s cherry and herb notes complement the cheese\'s earthy, nutty character. Food-friendly Italian classics.'
            },
            {
                name: 'Prosecco',
                description: 'Light-bodied sparkling wine with fresh fruit, crisp acidity, and gentle bubbles.',
                reason: 'Both are approachable and food-friendly. The wine\'s freshness enhances the cheese\'s mild, nutty character.'
            },
            {
                name: 'Gewürztraminer',
                description: 'Full-bodied aromatic white wine with lychee, rose, and spicy notes.',
                reason: 'The wine\'s spicy, floral character enhances the cheese\'s mild, nutty notes. Rich and aromatic combination.'
            },
            {
                name: 'Pinot Noir',
                description: 'Light to medium-bodied red wine with red fruit, earth, and silky texture.',
                reason: 'The wine\'s earthy notes complement the cheese\'s nutty character. Both have elegant, subtle flavors.'
            }
        ]
    },
    {
        id: 'cheese-15',
        name: 'Comte',
        type: 'Hard Cheese - Cow\'s Milk',
        pairings: [
            {
                name: 'Pinot Noir',
                description: 'Light to medium-bodied red wine with red fruit, earth, and silky texture.',
                reason: 'Classic French pairing where the wine\'s elegance matches the cheese\'s refined character. Fruity notes create harmony.'
            },
            {
                name: 'Bordeaux',
                description: 'Full-bodied red blend with complex structure, dark fruit, and aging potential.',
                reason: 'Classic French pairing showcasing terroir and aging potential. Wine\'s elegance complements cheese\'s refined complexity.'
            },
            {
                name: 'Merlot',
                description: 'Medium to full-bodied red wine with plum flavors and smooth, soft tannins.',
                reason: 'The wine\'s plum and cherry notes enhance the cheese\'s fruity characteristics. Both share refined elegance.'
            },
            {
                name: 'Beaujolais',
                description: 'Light-bodied red wine with fresh red fruit, low tannins, and bright acidity.',
                reason: 'French regional pairing. The wine\'s cherry notes complement the cheese\'s fruity characteristics harmoniously.'
            },
            {
                name: 'Chardonnay',
                description: 'Full-bodied white wine with buttery, creamy texture and subtle oak notes.',
                reason: 'The wine\'s buttery notes enhance the cheese\'s nutty complexity. French pairing with shared elegance.'
            }
        ]
    },
    {
        id: 'cheese-16',
        name: 'Smoked Gouda',
        type: 'Semi-Hard Cheese - Cow\'s Milk',
        pairings: [
            {
                name: 'Syrah/Shiraz',
                description: 'Full-bodied red wine with dark fruit, pepper, smoke, and bold tannins.',
                reason: 'The wine\'s smoky, meaty notes mirror the cheese\'s smokiness. Bold, barbecue-like flavor experience.'
            },
            {
                name: 'Zinfandel',
                description: 'Full-bodied red wine with jammy fruit, spice, and bold character.',
                reason: 'The wine\'s spicy, smoky notes mirror the cheese\'s smokiness. Bold flavors create barbecue-inspired pairing.'
            },
            {
                name: 'Malbec',
                description: 'Full-bodied red wine with dark, concentrated fruit and robust tannins.',
                reason: 'The wine\'s bold character enhances the cheese\'s smoky, caramelized notes. Rich and deeply flavorful.'
            },
            {
                name: 'Cabernet Sauvignon',
                description: 'Full-bodied red wine with bold tannins, dark fruit, and structured profile.',
                reason: 'The wine\'s bold structure stands up to the cheese\'s intense smoky character. Both are powerful and robust.'
            },
            {
                name: 'Bordeaux',
                description: 'Full-bodied red blend with complex structure, dark fruit, and aging potential.',
                reason: 'The wine\'s complexity matches the cheese\'s layered smoky and caramelized flavors. Sophisticated and intense.'
            }
        ]
    },
    {
        id: 'cheese-17',
        name: 'Ricotta',
        type: 'Fresh Cheese - Cow\'s/Sheep\'s Milk',
        pairings: [
            {
                name: 'Prosecco',
                description: 'Light-bodied sparkling wine with fresh fruit, crisp acidity, and gentle bubbles.',
                reason: 'The wine\'s crisp, fruity character complements the cheese\'s light sweetness. Both are delicate and refreshing.'
            },
            {
                name: 'Pinot Grigio',
                description: 'Light-bodied white wine with crisp acidity, mineral notes, and citrus flavors.',
                reason: 'Both are subtle and delicate, allowing each other to shine. The wine\'s acidity brightens the cheese\'s mild sweetness.'
            },
            {
                name: 'Sauvignon Blanc',
                description: 'Light to medium-bodied white wine with high acidity, citrus, and herbal notes.',
                reason: 'The wine\'s bright acidity enhances the cheese\'s fresh, delicate character. Light and refreshing combination.'
            },
            {
                name: 'Rosé',
                description: 'Light to medium-bodied wine with fresh berry flavors and crisp acidity.',
                reason: 'The wine\'s berry notes add complexity to the cheese\'s mild sweetness. Light and versatile pairing.'
            },
            {
                name: 'Beaujolais',
                description: 'Light-bodied red wine with fresh red fruit, low tannins, and bright acidity.',
                reason: 'The wine\'s light, fresh character matches the cheese\'s delicate nature. Gentle, easy-drinking pairing.'
            }
        ]
    },
    {
        id: 'cheese-18',
        name: 'Swiss',
        type: 'Hard Cheese - Cow\'s Milk',
        pairings: [
            {
                name: 'Merlot',
                description: 'Medium to full-bodied red wine with plum flavors and smooth, soft tannins.',
                reason: 'The wine\'s fruit-forward character balances the cheese\'s subtle sweetness. Neither dominates, making it versatile.'
            },
            {
                name: 'Pinot Grigio',
                description: 'Light-bodied white wine with crisp acidity, mineral notes, and citrus flavors.',
                reason: 'The wine\'s light character allows the cheese\'s subtle flavors to emerge. Easy, everyday pairing.'
            },
            {
                name: 'Beaujolais',
                description: 'Light-bodied red wine with fresh red fruit, low tannins, and bright acidity.',
                reason: 'The wine\'s fruity character enhances the cheese\'s mild, nutty sweetness. Both are gentle and food-friendly.'
            },
            {
                name: 'Chardonnay',
                description: 'Full-bodied white wine with buttery, creamy texture and subtle oak notes.',
                reason: 'The wine\'s richness complements the cheese\'s mild, slightly sweet character. Smooth and approachable.'
            },
            {
                name: 'Riesling',
                description: 'Light to medium-bodied white wine with floral aromas, acidity, and touch of sweetness.',
                reason: 'The wine\'s hint of sweetness enhances the cheese\'s natural sweetness. Delicate and harmonious pairing.'
            }
        ]
    },
    {
        id: 'cheese-19',
        name: 'Monterey Jack',
        type: 'Semi-Soft Cheese - Cow\'s Milk',
        pairings: [
            {
                name: 'Chardonnay',
                description: 'Full-bodied white wine with buttery, creamy texture and subtle oak notes.',
                reason: 'The wine\'s richness complements the cheese\'s creamy simplicity. Buttery qualities in both create harmony.'
            },
            {
                name: 'Sauvignon Blanc',
                description: 'Light to medium-bodied white wine with high acidity, citrus, and herbal notes.',
                reason: 'The wine\'s bright acidity enhances the cheese\'s mild, creamy character. Fresh and balanced pairing.'
            },
            {
                name: 'Zinfandel',
                description: 'Full-bodied red wine with jammy fruit, spice, and bold character.',
                reason: 'Especially with pepper jack, the wine\'s fruit and spice complement the cheese\'s heat. Bold American pairing.'
            },
            {
                name: 'Merlot',
                description: 'Medium to full-bodied red wine with plum flavors and smooth, soft tannins.',
                reason: 'The wine\'s smooth character matches the cheese\'s creamy texture. Easy-drinking, approachable combination.'
            },
            {
                name: 'Rosé',
                description: 'Light to medium-bodied wine with fresh berry flavors and crisp acidity.',
                reason: 'The wine\'s versatility matches the cheese\'s mild character. Fruit notes add complexity to simple cheese.'
            }
        ]
    },
    {
        id: 'cheese-20',
        name: 'Muenster',
        type: 'Semi-Soft Cheese - Cow\'s Milk',
        pairings: [
            {
                name: 'Riesling',
                description: 'Light to medium-bodied white wine with floral aromas, acidity, and touch of sweetness.',
                reason: 'The wine\'s fruity character enhances the cheese\'s mild, buttery notes. Approachable pairing that highlights wine\'s aromatics.'
            },
            {
                name: 'Gewürztraminer',
                description: 'Full-bodied aromatic white wine with lychee, rose, and spicy notes.',
                reason: 'The wine\'s aromatic, spicy character complements the cheese\'s mild creaminess. Exotic yet approachable.'
            },
            {
                name: 'Pinot Noir',
                description: 'Light to medium-bodied red wine with red fruit, earth, and silky texture.',
                reason: 'The wine\'s soft tannins and red fruit complement the cheese\'s mild, creamy character. Gentle and balanced.'
            },
            {
                name: 'Beaujolais',
                description: 'Light-bodied red wine with fresh red fruit, low tannins, and bright acidity.',
                reason: 'The wine\'s fresh, fruity character matches the cheese\'s mild, buttery notes. Easy-drinking and versatile.'
            },
            {
                name: 'Chardonnay',
                description: 'Full-bodied white wine with buttery, creamy texture and subtle oak notes.',
                reason: 'Both share creamy, buttery characteristics. The wine\'s richness complements the cheese\'s smooth texture.'
            }
        ]
    }
];

// Application State
let currentMode = 'wine';
let selectedItem = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeTabs();
    renderWineList();
    initializeSearch();
});

// Tab switching functionality
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabType = button.getAttribute('data-tab');
            switchTab(tabType);
        });
    });
}

function switchTab(tabType) {
    currentMode = tabType;
    selectedItem = null;
    
    // Update tab buttons
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-tab') === tabType) {
            btn.classList.add('active');
        }
    });
    
    // Update panels
    document.getElementById('wine-panel').classList.toggle('hidden', tabType !== 'wine');
    document.getElementById('cheese-panel').classList.toggle('hidden', tabType !== 'cheese');
    
    // Render appropriate list
    if (tabType === 'wine') {
        renderWineList();
        document.getElementById('wine-search').value = '';
    } else {
        renderCheeseList();
        document.getElementById('cheese-search').value = '';
    }
    
    // Clear pairings display
    clearPairings();
}

// Render wine list
function renderWineList() {
    const wineList = document.getElementById('wine-list');
    wineList.innerHTML = '';
    
    wineData.forEach(wine => {
        const wineItem = createListItem(wine, 'wine');
        wineList.appendChild(wineItem);
    });
}

// Render cheese list
function renderCheeseList() {
    const cheeseList = document.getElementById('cheese-list');
    cheeseList.innerHTML = '';
    
    cheeseData.forEach(cheese => {
        const cheeseItem = createListItem(cheese, 'cheese');
        cheeseList.appendChild(cheeseItem);
    });
}

// Create list item element
function createListItem(item, type) {
    const div = document.createElement('div');
    div.className = 'list-item';
    div.setAttribute('data-id', item.id);
    div.setAttribute('data-name', item.name.toLowerCase());
    
    div.innerHTML = `
        <div class="item-name">${item.name}</div>
        <div class="item-type">${item.type}</div>
    `;
    
    div.addEventListener('click', () => {
        selectItem(item, type, div);
    });
    
    return div;
}

// Select item and display pairings
function selectItem(item, type, element) {
    // Remove previous selection
    const listContainer = type === 'wine' 
        ? document.getElementById('wine-list')
        : document.getElementById('cheese-list');
    
    listContainer.querySelectorAll('.list-item').forEach(el => {
        el.classList.remove('selected');
    });
    
    // Add selection to clicked item
    element.classList.add('selected');
    selectedItem = item;
    
    // Display pairings
    displayPairings(item, type);
}

// Display pairings
function displayPairings(item, type) {
    const pairingsContent = document.getElementById('pairings-content');
    const emptyState = document.querySelector('.empty-state');
    
    emptyState.style.display = 'none';
    pairingsContent.classList.remove('hidden');
    
    const pairingType = type === 'wine' ? 'Cheese' : 'Wine';
    const pairingTypePlural = type === 'wine' ? 'cheeses' : 'wines';
    
    let html = `
        <div class="pairings-header">
            <h2 class="pairings-title">${item.name}</h2>
            <p class="pairings-subtitle">Perfect ${pairingTypePlural} to pair with this ${type}</p>
        </div>
    `;
    
    item.pairings.forEach(pairing => {
        html += `
            <div class="pairing-card">
                <h3 class="pairing-name">${pairing.name}</h3>
                <p class="pairing-description">${pairing.description}</p>
                <div class="pairing-reason">
                    <div class="reason-label">Why This Pairing Works</div>
                    <div class="reason-text">${pairing.reason}</div>
                </div>
            </div>
        `;
    });
    
    pairingsContent.innerHTML = html;
}

// Clear pairings display
function clearPairings() {
    const pairingsContent = document.getElementById('pairings-content');
    const emptyState = document.querySelector('.empty-state');
    
    pairingsContent.classList.add('hidden');
    emptyState.style.display = 'flex';
}

// Initialize search functionality
function initializeSearch() {
    const wineSearch = document.getElementById('wine-search');
    const cheeseSearch = document.getElementById('cheese-search');
    
    wineSearch.addEventListener('input', (e) => {
        filterList(e.target.value, 'wine');
    });
    
    cheeseSearch.addEventListener('input', (e) => {
        filterList(e.target.value, 'cheese');
    });
}

// Filter list based on search input
function filterList(searchTerm, type) {
    const listContainer = type === 'wine' 
        ? document.getElementById('wine-list')
        : document.getElementById('cheese-list');
    
    const items = listContainer.querySelectorAll('.list-item');
    const search = searchTerm.toLowerCase().trim();
    
    items.forEach(item => {
        const itemName = item.getAttribute('data-name');
        if (itemName.includes(search)) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });
}

