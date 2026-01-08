import React, { useState } from 'react';

import '@fortawesome/fontawesome-free/css/all.css';
import 'bulma/css/bulma.css';
import './App.scss';
import classnames from 'classnames';

import peopleFromServer from './people.json';
import { SelectButton } from './components/SelectButton/SelectButton';
import { TableHeader } from './components/TableHeader/TableHeader';

const FILTER_ALL = 'all';
const FILTER_F = 'f';
const FILTER_M = 'm';

function isPersonSelected(personList, person) {
  //return selectedPerson?.slug === person.slug;

  return personList.some(personFromList => personFromList.slug === person.slug);
}

function normalizeSearchQuery(searchQuery) {
  return searchQuery.trim().toLowerCase();
}

function filterPeopleList(incomePeople, filterBy, searchBy, sortBy) {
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

export function App() {
  //const [selectedPerson, setSelectedPerson] = useState(null); // undefined

  const [listSelectedPersons, setListSelectedPersons] = useState([]);
  const [filterBy, setFilerBy] = useState('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState(''); // '', 'bornAsc', 'bornDesc'
  console.log('sortBy - ', sortBy);

  //const peoples = peopleFromServer;
  const peoples = filterPeopleList(peopleFromServer, filterBy, search, sortBy);

  function handlePersonSelected(person) {
    if (isPersonSelected(listSelectedPersons, person)) {
      setListSelectedPersons(
        listSelectedPersons.filter(
          personFromList => personFromList.slug !== person.slug,
        ),
      );
      //setSelectedPerson(undefined);
    } else {
      //setSelectedPerson(person);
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

        return;

      default:
    }
  }

  return (
    <div className="box">
      <h1 className="title">People table {listSelectedPersons.length}</h1>

      <div className="block">
        <div className="buttons has-addons">
          <button
            type="button"
            className={classnames('button', {
              'is-info': filterBy === FILTER_ALL,
            })}
            onClick={() => handleChangeFilter(FILTER_ALL)}
          >
            all
          </button>
          <button
            type="button"
            className={classnames('button', {
              'is-info': filterBy === FILTER_M,
            })}
            onClick={() => handleChangeFilter(FILTER_M)}
          >
            m
          </button>
          <button
            type="button"
            className={classnames('button', {
              'is-info': filterBy === FILTER_F,
            })}
            onClick={() => handleChangeFilter(FILTER_F)}
          >
            f
          </button>
        </div>

        <input
          type="search"
          onChange={event => handleSearchValue(event.target.value)}
        />
      </div>

      <table className="table is-striped is-narrow">
        <TableHeader onClick={() => handleSortClick()} />

        <tbody>
          {peoples.map(person => (
            <tr
              key={person.slug}
              className={classnames(
                {
                  'has-background-warning': isPersonSelected(
                    listSelectedPersons,
                    person,
                  ),
                },
                'is-clickable',
              )}
              onClick={() => handlePersonSelected(person)}
            >
              <td>{person.name}</td>
              <td>{person.sex}</td>
              <td>{person.born}</td>
              <td>
                <SelectButton
                  isPersonSelected={isPersonSelected(
                    listSelectedPersons,
                    person,
                  )}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
