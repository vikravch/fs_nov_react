export function isPersonSelected(personList, person) {
  // return selectedPerson?.slug === person.slug;

  return personList.some(personFromList => personFromList.slug === person.slug);
}
