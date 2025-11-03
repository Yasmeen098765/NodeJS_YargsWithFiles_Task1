const fs = require('fs')
//1
const displayAllPerson = () => {
    const allData = loadAllData()
    if (allData.length === 0) {
        console.log('not found data users in users file')
    } else {
        console.log('______________________________________')
        console.log('Display All data users of users file :')
        allData.map((person) => {
            console.log(`
        id: ${person.id}
        fname: ${person.fname} 
        lname: ${person.lname} 
        age: ${person.age} 
        city: ${person.city}`)
            console.log('______________________________________')
        })
    }
}

// __________________________________________________
//2
const deletePerson = (id) => {
    const allData = loadAllData()
    if (allData.length === 0) {
        console.log('not found data users in users file')
    } else {
        const isfound = allData.filter((person) => {
            return (person.id === id)
        })
        if (isfound.length === 1) {
            const dataFilter = allData.filter((person) => {
                return person.id != id
            })
            console.log('success delete user by id of users file')
            console.log('______________________________________')
            saveData(dataFilter)
        } else {
            console.log('id user not found in users file')
        }
    }

}
// __________________________________________________
//3
const addPerson = (id, fname, lname, age, city) => {
    const allData = loadAllData()
    if (allData.length === 0) {
        allData.push({
            id,
            fname: fname,
            lname,
            age: age,
            city: city
        })
        console.log('success add new user to users file')
        console.log('______________________________________')
        saveData(allData)
    } else {
        const isunique = allData.filter((person) => {
            return ((person.id === id) || (person.id === id && person.fname === fname && person.lname === lname) || (person.id === id && person.fname === fname && person.lname === lname && person.city === city && person.age === age))
        })
        if (isunique.length > 0) {
            console.log('data user already found in users file')
            console.log('______________________________________')
        } else {
            allData.push({
                id,
                fname,
                lname,
                age,
                city
            })
            console.log('success add new user to users file')
            console.log('______________________________________')
            saveData(allData)
        }
    }
}
// __________________________________________________
//4_
const loadAllData = () => {
    try {
        return JSON.parse(fs.readFileSync("data.json").toString())
    } catch {
        return []
    }
}
// __________________________________________________
//5_
const saveData = (data) => {
    fs.writeFileSync("data.json", JSON.stringify(data))
}
// __________________________________________________
//6_
const displayPerson = (id) => {
    const allData = loadAllData()
    if (allData.length === 0) {
        console.log('not found data users in users file')
    } else {
        const isfound = allData.filter((person) => {
            return (person.id === id)
        })
        if (isfound.length === 1) {
            console.log('Display user by id of users file :')
            const dataFilter = allData.filter((person) => {
                return person.id === id
            })
            console.log(`
            id: ${dataFilter[0].id}
            fname: ${dataFilter[0].fname} 
            lname: ${dataFilter[0].lname} 
            age: ${dataFilter[0].age} 
            city: ${dataFilter[0].city}`)
            console.log('______________________________________')
        } else {
            console.log('id user not found in users file')
        }
    }
}
// __________________________________________________

module.exports = {
    addPerson,
    deletePerson,
    displayAllPerson,
    displayPerson
}
