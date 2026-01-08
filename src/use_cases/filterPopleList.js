import { normalizeSearchQuery } from './normalizeSearchQuery';
import { FILTER_ALL } from '../components/FilterComponents/FilterButtonsBox';

export function filterPeopleList(incomePeople, filterBy, searchBy, sortBy) {
  let resArray = incomePeople;

  if (filterBy !== FILTER_ALL) {
    resArray = resArray.filter(person => person.sex === filterBy);
  }

  if (searchBy) {
    const searchQuery = normalizeSearchQuery(searchBy);

    resArray = resArray.filter(person =>
      person.name.toLowerCase().includes(searchQuery),
    );
  }

  if (sortBy === 'bornAsc') {
    resArray = [
      ...resArray.sort((person1, person2) => person1.born - person2.born),
    ];
  }

  if (sortBy === 'bornDesc') {
    resArray = [
      ...resArray.sort((person1, person2) => person2.born - person1.born),
    ];
  }

  return resArray;
}
