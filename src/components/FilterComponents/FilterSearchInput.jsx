export const FilterSearchInput = ({ handleNewValue }) => (
  <input type="search" onChange={event => handleNewValue(event.target.value)} />
);
