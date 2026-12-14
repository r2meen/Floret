/* Floret data: flowers, houses, garden styles, food and companions */
const FL=`Daisy|Bellis perennis|Europe|Innocence|Its name means “day’s eye” because it opens at dawn|#ffffff|d|#f5c20c
Sunflower|Helianthus annuus|North America|Loyalty|Young heads follow the sun across the sky|#f6b800|d|#3d2410
Tulip|Tulipa|Central Asia|Perfect love|Dutch “tulip mania” in 1637 priced bulbs above houses|#e8452c|b|
Rose|Rosa|Asia|Love|Roses are cousins of apples and almonds|#e11d48|r|
Lavender|Lavandula|Mediterranean|Calm|Romans scented their baths with it|#9b7ede|p|
Lotus|Nelumbo nucifera|Asia|Purity|Its leaves shed mud, called the lotus effect|#f78fb3|l|
Marigold|Tagetes|Americas|Warmth|Used on Day of the Dead altars|#ff9f1c|d|#a85a00
Cherry Blossom|Prunus serrulata|Japan|Renewal|Hanami picnics celebrate its short bloom|#ffc2d9|s|
Orchid|Orchidaceae|Tropics|Luxury|Vanilla comes from an orchid’s seed pod|#d946ef|s|
Hibiscus|Hibiscus rosa-sinensis|Asia|Delicate beauty|Each flower lasts only one day|#ff3d6e|s|
Peony|Paeonia|China|Honour|Some plants live over 50 years|#ff8fb1|r|
Poppy|Papaver rhoeas|Europe|Remembrance|Seeds can sleep in soil for decades|#e8281e|b|
Lily|Lilium|Northern Hemisphere|Purity|Its pollen is toxic to cats|#fff1f6|s|
Iris|Iris germanica|Europe|Hope|Named for the Greek goddess of rainbows|#6a5acd|s|
Dahlia|Dahlia|Mexico|Dignity|It is Mexico’s national flower|#ff6b6b|r|
Chrysanthemum|Chrysanthemum|East Asia|Longevity|Japan’s imperial seal is a chrysanthemum|#ffd23a|d|#e0a800
Hydrangea|Hydrangea|East Asia|Gratitude|Soil acidity shifts its colour|#7fa8ff|c|
Lilac|Syringa vulgaris|Europe|First love|Its scent is common in perfume|#c9a7ff|c|
Jasmine|Jasminum|South Asia|Sweet love|Many varieties open at night|#fffdf0|s|
Carnation|Dianthus caryophyllus|Mediterranean|Fascination|One of the oldest cultivated flowers|#ff5c8a|r|
Zinnia|Zinnia elegans|Mexico|Remembering friends|Zinnias bloomed aboard the space station|#ff7f50|d|#7a3e00
Cosmos|Cosmos bipinnatus|Mexico|Harmony|Its name comes from the Greek for order|#ff8fd0|d|#f6c500
Pansy|Viola tricolor|Europe|Thoughtfulness|Its face-like pattern inspired its name|#8e5bd6|s|
Snapdragon|Antirrhinum|Mediterranean|Grace|Squeeze a bloom and it snaps open|#ff9f6b|p|
Foxglove|Digitalis purpurea|Europe|Caution|Source of heart medicine, also poisonous|#c77dff|p|
Gerbera|Gerbera|Africa|Cheerfulness|A favourite of florists worldwide|#ff7a59|d|#3d2410
Magnolia|Magnolia|Americas and Asia|Dignity|Among the oldest flowering plants, older than bees|#fbe3ea|b|
Camellia|Camellia japonica|East Asia|Admiration|Tea comes from a close relative|#ff5d8f|r|
Gardenia|Gardenia jasminoides|Asia|Joy|Prized for its heavy sweet scent|#fffdf5|r|
Bluebell|Hyacinthoides|Europe|Humility|British woods turn blue with them each spring|#5b6ee1|p|
Anemone|Anemone|Northern Hemisphere|Anticipation|Its name means daughter of the wind|#e84a8a|d|#2a1b3d
Ranunculus|Ranunculus|Asia|Radiance|It has dozens of paper-thin petals|#ff9a3c|r|
Hyacinth|Hyacinthus|Mediterranean|Playfulness|Named after a Greek myth|#7f7fff|p|
Daffodil|Narcissus|Europe|New beginnings|It is the national flower of Wales|#ffe135|b|
Water Lily|Nymphaeaceae|Worldwide|Peace|Monet painted over 250 of them|#ffb7d5|l|
Baby’s Breath|Gypsophila|Eurasia|Everlasting love|Fine sprays fill bouquets|#ffffff|c|`.split('\n').map((s,i)=>{const a=s.split('|');return{n:a[0],s:a[1],o:a[2],m:a[3],f:a[4],c:a[5],t:a[6],d:a[7]||'#f5c84c',$:10+i*14}});
FL.push(...`Freesia|Freesia|South Africa|Friendship|Its scent is bright and citrusy|#ffd54a|s|
Gladiolus|Gladiolus|Africa|Strength of character|Its name comes from the Latin for little sword|#ff6f91|p|
Delphinium|Delphinium|Northern Hemisphere|Openness|Tall spires attract bumblebees|#4f6df5|p|
Lupine|Lupinus|Americas|Imagination|Its pea-like pods hold edible lupin beans|#8a63d2|p|
Sweet Pea|Lathyrus odoratus|Italy|Blissful pleasure|Its scent made it a Victorian favourite|#ffb3d9|s|
Plumeria|Plumeria|Central America|Grace|Used in Hawaiian leis|#ffe2a8|s|
Bird of Paradise|Strelitzia|South Africa|Joy|Its bloom looks like a bird in flight|#ff8a1f|s|
Protea|Protea|South Africa|Courage|One of the oldest flower families on Earth|#ff7a90|r|
Echinacea|Echinacea|North America|Health|Traditionally brewed as a herbal tea|#e5629a|d|#8a3a10
Black-eyed Susan|Rudbeckia hirta|North America|Justice|It is the state flower of Maryland|#ffb81c|d|#2a1a10
Cornflower|Centaurea cyanus|Europe|Hope|Its petals were once used to make blue ink|#4a7bd8|d|#2b3a8a
Aster|Aster|Eurasia|Patience|Its name means star in Greek|#9a7be0|d|#f2c200
Begonia|Begonia|Tropics|Caution|Its leaves are often as striking as its blooms|#ff7a8a|r|
Petunia|Petunia|South America|Comfort|It is related to tobacco and tomatoes|#c453b8|b|
Fuchsia|Fuchsia|Central America|Humble love|Its drooping blooms look like ballerinas|#e83e8c|b|
Clematis|Clematis|Worldwide|Mental beauty|Many vines climb using twisting leaf stalks|#8e44ad|s|
Wisteria|Wisteria|East Asia|Devotion|Its vines can live for over a hundred years|#b39ddb|p|
Bougainvillea|Bougainvillea|South America|Passion|Its colour comes from papery bracts, not petals|#ff2d95|c|
Poinsettia|Euphorbia pulcherrima|Mexico|Good cheer|Its red leaves are bracts around tiny flowers|#d62828|s|
Calla Lily|Zantedeschia|Southern Africa|Beauty|It isn’t a true lily|#fffdf5|b|`.split('\n').map(s=>{const a=s.split('|');return{n:a[0],s:a[1],o:a[2],m:a[3],f:a[4],c:a[5],t:a[6],d:a[7]||'#f5c84c',$:0}}));
const HO=[['Sunny Cottage',0xffe8d6,0xd9776a,'gable',9,5,7],['Lilac Villa',0xefe3ff,0x8a6fc9,'gable',12,6,8],['Modern Loft',0xf4f4f4,0x3a3a4a,'flat',11,5.5,8],['Farmhouse',0xf6c9a0,0x7a4a3a,'gable',10,6.5,8],['Glasshouse',0xcfeff0,0x9fd8dc,'dome',10,4,8],['Treehouse',0xc8a46e,0x5aa05a,'tree',6,3.5,6]],
GS=[['Meadow',[.16,.36,.12],[.36,.6,.2]],['Zen Sand',[.62,.56,.42],[.85,.8,.66]],['Cottage',[.12,.34,.14],[.42,.68,.25]],['Tropical',[.05,.3,.12],[.2,.6,.3]]],
FD=['Carrot','Apple','Fish','Seeds','Berries','Honey','Clover','Bread'],FE={Carrot:'🥕',Apple:'🍎',Fish:'🐟',Seeds:'🌰',Berries:'🍓',Honey:'🍯',Clover:'🍀',Bread:'🥖'},HX=0,HZ=-27,
AN=`Kitten|#e8a96b|#fff3e0|p|l|1|Fish,Honey|
Puppy|#c98f5a|#f6e3c8|r|l|1.1|Bread,Apple|patch
Bunny|#f6f6f6|#ffe4ec|l|p|.9|Carrot,Clover|
Fox|#e8742a|#fff4e6|p|l|1.05|Berries,Fish|
Duckling|#ffd84a|#fff2a8|n|n|.8|Seeds,Bread|beak
Panda|#ffffff|#ffffff|r|p|1.2|Clover,Apple|panda
Fawn|#c8915a|#f6e0c4|r|p|1.1|Apple,Clover|spots
Hedgehog|#8a6a4f|#f0d9bc|r|n|.85|Berries,Seeds|spikes
Piglet|#ffb0c4|#ffd5e0|r|p|1|Apple,Carrot|snout
Lamb|#fdfbf5|#fdfbf5|r|p|1|Clover,Bread|wool
Penguin|#2f3b52|#ffffff|n|n|1|Fish,Berries|beak
Frog|#7ac86a|#d6f5a8|n|n|.8|Honey,Berries|frog`.split('\n').map(s=>s.split('|'));
