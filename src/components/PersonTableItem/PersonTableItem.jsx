import classnames from 'classnames';
import { SelectButton } from '../SelectButton/SelectButton';
import { isPersonSelected } from '../../use_cases/isPersonSelected';

export const PersonTableItem = ({
  person,
  listSelectedPersons,
  onPersonClick,
}) => (
  <tr
    key={person.slug}
    className={classnames(
      {
        'has-background-warning': isPersonSelected(listSelectedPersons, person),
      },
      'is-clickable',
    )}
    onClick={() => onPersonClick()}
  >
    <td>{person.name}</td>
    <td>{person.sex}</td>
    <td>{person.born}</td>
    <td>
      <SelectButton
        isPersonSelected={isPersonSelected(listSelectedPersons, person)}
      />
    </td>
  </tr>
);
