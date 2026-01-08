/* eslint-disable function-paren-newline */
import React, { useState } from 'react';

import '@fortawesome/fontawesome-free/css/all.css';
import 'bulma/css/bulma.css';
import './App.scss';

import peopleFromServer from './people.json';
import { TableHeader } from './components/TableHeader/TableHeader';
import { FilterSearchInput } from './components/FilterComponents/FilterSearchInput';
import { FilterButtonsBox } from './components/FilterComponents/FilterButtonsBox';
import { isPersonSelected } from './use_cases/isPersonSelected';
import { filterPeopleList } from './use_cases/filterPopleList';
import { PersonTableItem } from './components/PersonTableItem/PersonTableItem';

export function App() {
  // const [selectedPerson, setSelectedPerson] = useState(null); // undefined

  const [listSelectedPersons, setListSelectedPersons] = useState([]);
  const [filterBy, setFilerBy] = useState('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState(''); // '', 'bornAsc', 'bornDesc'

  // const peoples = peopleFromServer;
  const peoples = filterPeopleList(peopleFromServer, filterBy, search, sortBy);

  function handlePersonSelected(person) {
    if (isPersonSelected(listSelectedPersons, person)) {
      setListSelectedPersons(
        listSelectedPersons.filter(
          personFromList => personFromList.slug !== person.slug,
        ),
      );
      // setSelectedPerson(undefined);
    } else {
      // setSelectedPerson(person);
      listSelectedPersons.push(person);
      setListSelectedPersons([...listSelectedPersons]);
    } // rerender
  }

  function handleChangeFilter(newFilter) {
    setFilerBy(newFilter);
  }

  function handleSearchValue(newSearch) {
    setSearch(newSearch);
  }

  function handleSortClick() {
    switch (sortBy) {
      case '':
        setSortBy('bornAsc');

        return;
      case 'bornAsc':
        setSortBy('bornDesc');

        return;
      case 'bornDesc':
        setSortBy('');
        break;
      default:
    }
  }

  return (
    <div className="box">
      <h1 className="title">People table {listSelectedPersons.length}</h1>

      <div className="block">
        <FilterButtonsBox
          filterBy={filterBy}
          changeFilter={newFilter => handleChangeFilter(newFilter)}
        />

        <FilterSearchInput
          handleNewValue={newSearch => handleSearchValue(newSearch)}
        />
      </div>

      <table className="table is-striped is-narrow">
        <TableHeader onClick={() => handleSortClick()} />

        <tbody>
          {peoples.map(person => (
            <PersonTableItem
              person={person}
              listSelectedPersons={listSelectedPersons}
              onPersonClick={() => handlePersonSelected(person)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
