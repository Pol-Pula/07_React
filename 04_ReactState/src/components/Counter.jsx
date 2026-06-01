import { useState } from "react";

function Counter() {
  // let count = 0;
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);

    // count = count + 1;
    //console.log("Count: ", count);

    // u console.log se povećava count za 1 sa svakim klikom, ali u UI-u ne,
    // u JS-u bi smo dohvatili element i sa innerHTML dodijelili novu vrijednost,
    // ali u React-u radimo na malo drugačiji način:
    // React komponenta je funkcija, kada React renderira komponentu on poziva tu funkciju
    // funkcija se izvrši, stvori lokalne varijable, vrati jsx i zatim završi; lokalne varijable nestaju.
    // Slijedeći put kad React pozove funkciju stvaraju se pak nove lokalne varijable, isto kao kod klasičnih funkcija
    // (svaki put kad pozovemo funkciju nama je count = 0);
    // Čak i kada bi ova varijabla nekako ostal zapamćena između poziva, React ne bi imao načina da zna da se ona promijenila,
    // jer React po defaultu ne promatra naše varijable (a u čistom JS-u bi sve morali napraviti ručno).
    // Sada nam je potreban nekakav eksplicitan signal da se ponovno renderira komponenta kada se ovo promijeni i da se ta promjena negdje zapamti.
    // Upravo zato koristimo tzv. "state"  varijable, odnosno globalno koristimo state.
    // State je nekakva vrijednost koja ostaje zapamćena između renderiranja i govori Reactu da ponovno renderira komponentu kada se promijeni.
    // ... (predavanje 28.05.2026. - od oko 35:00 minute)
  }

  return (
    <div>
      <p>Count: {count}</p>
      <button type="button" onClick={handleClick}>
        Increment
      </button>
    </div>
  );
}

export default Counter;
