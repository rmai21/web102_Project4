import { useState } from "react";

function randomCat({ banList, setBanList }) {
  const [cat, setCat] = useState(null);
  const [discoveredCats, setDiscoveredCats] = useState([]);

  async function getRandomCat() {
    try {
      const res = await fetch("https://api.thecatapi.com/v1/images/search?has_breeds=1", {
        headers: {
          "x-api-key": "live_i346o5rRqH0YKMTb7ht6a110Qg7fjDbc3ErNSEIRdEIe29HfeNIvEM1QkbsFdAAL",
        },
      });
      const data = await res.json();
      const catData = data[0];
      const breed = catData.breeds[0];

      const newCat = {
        image: catData.url,
        breed: breed.name,
        origin: breed.origin,
        lifeSpan: breed.life_span,
      };

      // if any banned attribute matches, skip
      if (
        banList.includes(newCat.breed) ||
        banList.includes(newCat.origin) ||
        banList.includes(newCat.lifeSpan)
      ) {
        getRandomCat();
        return;
      }

      setCat(newCat);
      setDiscoveredCats((prev) => [...prev, newCat]);
    } catch (err) {
      console.error("Error fetching cat:", err);
    }
  }

  const toggleBan = (value) => {
    setBanList((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value]
    );
  };

  return (
    <div style={{ display: "flex", gap: "2rem" }}>
      {/* Left side: Discovered cats */}
      <div style={{ width: "30%" }}>
        <h2>Discovered Cats</h2>
        <ul>
          {discoveredCats.map((c, idx) => (
            <li key={idx}>
              <img src={c.image} alt={c.breed} width="80" />
              <p>{c.breed}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Right side: Current cat info */}
      <div style={{ width: "70%" }}>
        <h1>Cat Finder</h1>
        {cat && (
          <>
            <img src={cat.image} alt={cat.breed} width="300" />
            <p onClick={() => toggleBan(cat.breed)}>Breed: {cat.breed}</p>
            <p onClick={() => toggleBan(cat.origin)}>Origin: {cat.origin}</p>
            <p onClick={() => toggleBan(cat.lifeSpan)}>Life Span: {cat.lifeSpan} years</p>
          </>
        )}
        <button onClick={getRandomCat}>Discover New Cat</button>
      </div>
    </div>
  );
}

export default randomCat;
