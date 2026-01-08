import classnames from 'classnames';

export const SelectButton = ({ isPersonSelected }) => (
  <button className={classnames('button', 'is-primary')} type="button">
    {isPersonSelected ? (
      <span className="icon is-small">
        <i className="fas fa-minus" />
      </span>
    ) : (
      <span className="icon is-small">
        <i className="fas fa-plus" />
      </span>
    )}
  </button>
);
