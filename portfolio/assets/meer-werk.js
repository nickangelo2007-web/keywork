/* ==========================================================================
   MEER WERK: de tegels in de pop-up "Meer werk".
   Alleen jij past dit bestand aan (in je GitHub-repository); bezoekers kunnen
   niets toevoegen. Na het opslaan zet Vercel de site vanzelf opnieuw live.

   Een project toevoegen: kopieer een blok { ... }, plak het in de lijst en
   pas de tekst aan. Zet een komma tussen de blokken.

   - title:   naam van het project
   - kind:    soort werk, bijvoorbeeld 'Poster' of 'Logo-animatie'
   - desc:    een of twee zinnen voor op de tegel en bovenaan de projectpagina
   - media:   pad naar het hoofdbeeld, zoals 'assets/work/naam.jpg' (.jpg, .png of .mp4)
   - alt:     korte beschrijving van het beeld, voor schermlezers
   - idea / process / result: alinea's voor de projectpagina (mag leeg blijven)
   - gallery: extra beelden voor onderaan de projectpagina (mag weg)
   - logo:    true als het beeld een logo is dat niet bijgesneden mag worden
   - link:    pad of adres van een versie die je kunt bekijken of bedienen,
              zoals 'assets/work/naam.html' (mag weg). Op de projectpagina komt
              dan een knop, en een klik op het hoofdbeeld opent hem ook.
   - linkLabel: tekst op die knop (mag weg, dan staat er 'Bekijk het project')
   ========================================================================== */
window.MEER_WERK = [
  {
    title: 'Opbouwhandleiding Pop-Up Lightbox',
    kind: 'Interactieve 3D-handleiding',
    desc: 'Een interactieve handleiding voor lichtbanner.nl die stap voor stap laat zien hoe je de opvouwbare lightbox opbouwt. Je kunt zelf door de stappen klikken en het model draaien.',
    media: 'assets/work/lightbox-opbouw.jpg',
    alt: 'Een 3D-model van de opgebouwde lightbox met verlichte lichtbanner.nl-print, bij de laatste stap Stroom aan',
    link: 'assets/work/lightbox-opbouw.html',
    linkLabel: 'Open de interactieve handleiding',
    idea: ['Ik maakte deze handleiding tijdens mijn stage bij Studio Convex, voor lichtbanner.nl. Het doel: laten zien hoe je de opvouwbare Pop-Up Lightbox opbouwt, van de trolley tot een verlichte print.'],
    process: ['Ik bouwde het model en de animaties in three.js. De 15 stappen zijn gebaseerd op foto’s van de echte opbouw. Met Terug en Volgende loop je door de stappen, en door te slepen draai je de camera rond het model.'],
    result: []
  },
  {
    title: 'Menukaart Beethoven Summit',
    kind: 'Drukwerk, grafisch ontwerp',
    desc: 'De menukaart voor de Beethoven Chip Talent Summit, in de stijl van het evenement.',
    media: 'assets/work/beethoven-menukaart.jpg',
    alt: 'Menukaart met het Beethoven-logo op een groene printplaat-achtergrond',
    idea: [],
    process: [],
    result: []
  },
  {
    title: 'Logo Beethoven Summit',
    kind: 'Logo',
    desc: 'Het logo van de Beethoven Chip Talent Summit 2026.',
    media: 'assets/work/beethoven-logo.png',
    alt: 'Het Beethoven-logo met een afstudeerhoed en printplaatlijnen',
    logo: true,
    idea: [],
    process: [],
    result: []
  },
  {
    title: 'Plattegrond Beethoven Summit',
    kind: 'Infographic',
    desc: 'Een plattegrond van de evenementlocatie met per zaal de tijden van de sessies.',
    media: 'assets/work/beethoven-plattegrond.jpg',
    alt: 'Plattegrond van de evenementlocatie met tijden per zaal',
    idea: [],
    process: [],
    result: []
  },
  {
    title: 'Presentatiedia’s Beethoven Summit',
    kind: 'Presentatieontwerp',
    desc: 'Dia’s voor de sessies van het evenement, met spreker, zaal en tijd.',
    media: 'assets/work/beethoven-netpresenter-1.jpg',
    alt: 'Presentatiedia met de titel Semicon Learning Centers en LLO in Twente',
    gallery: ['assets/work/beethoven-netpresenter-2.jpg'],
    idea: [],
    process: [],
    result: []
  }
];
