import { FilterSelectButton } from './FilterSelectButton';

export const FILTER_ALL = 'all';
export const FILTER_F = 'f';
export const FILTER_M = 'm';

const FILTER_OPTIONS = [FILTER_ALL, FILTER_F, FILTER_M];

export const FilterButtonsBox = ({ filterBy, changeFilter }) => (
  <div className="buttons has-addons">
    {FILTER_OPTIONS.map(filterOption => (
      <FilterSelectButton
        isSelected={filterBy === filterOption}
        onSelect={() => changeFilter(filterOption)}
      >
        {filterOption}
      </FilterSelectButton>
    ))}
  </div>
);
