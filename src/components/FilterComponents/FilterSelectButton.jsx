import classnames from 'classnames';

export const FilterSelectButton = ({ isSelected, onSelect, children }) => (
  <button
    type="button"
    className={classnames('button', {
      'is-info': isSelected,
    })}
    onClick={() => onSelect()}
  >
    {children}
  </button>
);
