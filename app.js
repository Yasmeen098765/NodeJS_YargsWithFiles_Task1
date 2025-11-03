
const operations = require('./operations.js')
const yargs = require("yargs")

//1
yargs.command({
  command: "add",
  describe: " to add an item ",
  builder: {
    id: {
      describe: "this is the id in add command",
      demandOption: true,
      type: "number"
    },
    fname: {
      describe: "this is the first name  in add command",
      demandOption: true,
      type: "string"
    },
    lname: {
      describe: "this is the last name  in add command",
      demandOption: true,
      type: "string"
    },
    age: {
      describe: "this is the age  in add command",
      demandOption: false,
      type: "number"
    },
    city: {
      describe: "this is the city in add command",
      demandOption: false,
      type: "string"
    }
  },
  handler: (x) => {
    operations.addPerson(x.id, x.fname, x.lname, x.age, x.city)
  }
})
// __________________________________________________
//2
yargs.command({
  command: "delete",
  describe: " to delete an item",
  builder: {
    id: {
      describe: "this is the id in delete command",
      demandOption: true,
      type: "number"
    }
  },
  handler: (x) => {
    operations.deletePerson(x.id)
  }
})
// __________________________________________________
//3
yargs.command({
  command: "display_all_iteams",
  describe: " to display  all iteams",
  handler: () => {
    operations.displayAllPerson()
  }
})
// __________________________________________________
//4
yargs.command({
  command: "display_iteam",
  describe: " to display iteam by id",
  builder: {
    id: {
      describe: "this is the id in delete command",
      demandOption: true,
      type: "number"
    }
  },
  handler: (x) => {
    operations.displayPerson(x.id)
  }
})
// __________________________________________________

yargs.parse()












