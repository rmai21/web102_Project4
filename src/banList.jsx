function banList({ banList, setBanList }) {
  const removeBan = (breed) => {
    setBanList(banList.filter((b) => b !== breed));
  };

  return (
    <div>
      <h1>Ban List</h1>
      <ul>
        {banList.map((breed) => (
          <li key={breed} onClick={() => removeBan(breed)}>
            {breed}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default banList;
