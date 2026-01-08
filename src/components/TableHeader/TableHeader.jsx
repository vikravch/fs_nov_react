/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
export const TableHeader = ({ onClick }) => (
  <thead onClick={onClick}>
    <tr>
      <th>name</th>
      <th>sex</th>
      <th>born</th>
    </tr>
  </thead>
);
