let friends = [
  {
    firstName: 'Harry',
    age: 11,
    isWizard: true,
    friends: ['Ron', 'Hermione', 'Hedwig'],
    introduce: function() {
      console.log('Greetings, my name is ${this.firstName}.');
    }
  },
  {
    firstName: 'Ron',
    age: 11,
    isWizard: true,
    friends: ['Harry', 'Hermione', 'Hedwig'],
    introduce: function() {
      console.log('Greetings, my name is ${this.firstName}.');
    }
  },
  {
    firstName: 'Hermione',
    age: 11,
    isWizard: true,
    friends: ['Ron', 'Harry', 'Hedwig'],
    introduce: function() {
      console.log('Greetings, my name is ${this.firstName}.');
    }
  },
  {

  firstName: 'Hedwig',
  age: 'unknown',
  isWizard: false,
  friends: ['Ron', 'Hermione', 'Harry'],
  introduce: function () {
    console.log(`${this.firstName} say hoot-hoot.`);
  }
}
]


let students = friends.filter(friend => {
  if (friend.isWizard === true) {
    return friend;
  }
});

console.log(students);
