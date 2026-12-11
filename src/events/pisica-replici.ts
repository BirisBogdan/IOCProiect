// Tot ce spune vocea în evenimentele pisicii, într-un singur loc.
// Pentru fiecare replică există o înregistrare în pisica-audio/<cheie>.mp3
// (generată cu pisica-audio/genereaza.py). Dacă lipsește, se folosește vocea browserului.
// Când schimbi sau adaugi o replică, rulează din nou scriptul.
// Format: o replică pe rând, `cheie: 'text',` (scriptul le citește așa).

export const R = {
    // Comune
    stele: 'Foarte bine! Ai primit stele!',
    bravo: 'Bravo!',
    foarteBine: 'Foarte bine!',
    ceFrumos: 'Ce frumos!',
    incaUnul: 'Încă unul!',

    // Laptele
    lapteStart: 'Pisicuței îi este sete! Găsește laptele și toarnă-l în bol.',
    lapteUnde: 'Unde e laptele? Atinge sticla cu lapte!',
    lapteMai: 'Mai toarnă lapte în bol!',
    lapteGresit: 'Pisicuța nu bea asta. Pisicuța vrea lapte!',
    lapteTurnat1: 'Bravo! Mai toarnă puțin!',
    lapteTurnat2: 'Foarte bine! Încă o dată!',
    laptePlin: 'Bolul e plin! Uite cum bea pisicuța laptele.',
    lapteGata: 'Bravo! Pisicuța a băut laptele și toarce de bucurie!',

    // Peria
    perieStart: 'Blana pisicuței s-a încâlcit! Pune degetul pe pisică și periaz-o, până dispar toate nodurile.',
    perieIndiciu: 'Pune degetul pe blana pisicuței și periaz-o!',
    perieGata: 'Bravo! Pisicuța are blana frumoasă și lucioasă! Uite cum toarce.',

    // Ghemul
    ghemStart: 'Pisicuța vrea să se joace! Atinge ghemul de lână ca să-l rostogolești.',
    ghemIndiciu: 'Atinge ghemul de lână!',
    ghem1: 'Hop! Pisicuța aleargă după ghem!',
    ghem2: 'Bravo! Încă o dată!',
    ghem3: 'Ce repede e pisicuța!',
    ghemGata: 'Bravo! Pisicuța a prins ghemul! S-a distrat de minune cu tine!',

    // Culcușul
    culcusStart: 'Pisicuța e obosită. Pune în coș lucrurile moi, ca să-i faci un culcuș.',
    culcusIndiciu: 'Ce e moale? Pune în coș ceva moale!',
    culcusPiatra: 'Piatra e tare! Pisicuța vrea ceva moale.',
    culcusCactus: 'Au, cactusul înțeapă! Pisicuța vrea ceva moale.',
    culcusMoale: 'Bravo! E moale! Mai pune ceva moale.',
    culcusGata: 'Bravo! Culcușul e gata! Hai, pisicuță, la somn.',
    culcusToarce: 'Auzi? Pisicuța toarce. E fericită în culcușul ei moale!',

    // Toarce
    toarceStart: 'Pisicuța vrea să fie mângâiată. Plimbă degetul pe blana ei!',
    toarceIndiciu: 'Plimbă degetul pe blana pisicuței, ca s-o mângâi!',
    toarceIiPlace: 'Îi place! Mai mângâi-o!',
    toarceAuzi: 'Auzi? Pisicuța toarce! Când toarce, înseamnă că e fericită.',
    toarceRunda1: 'Uite două pisicuțe. Care pisicuță toarce și e fericită? Atinge-o!',
    toarceRunda2: 'Încă o dată! Care pisicuță e fericită?',
    toarceRundaIndiciu: 'Pisicuța fericită are ochii închiși și zâmbește.',
    toarceGresit: 'Pisicuța asta e supărată. Caută pisicuța care toarce!',
    toarceCorect: 'Bravo! Asta e pisicuța fericită!',
    toarceGata: 'Bravo! Știi când pisicuța e fericită: atunci când toarce!',
} as const;
