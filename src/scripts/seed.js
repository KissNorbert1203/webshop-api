const bcrypt = require('bcrypt');
const config = require('../config');
const { sequelize, User, Product, Customer } = require('../models')

const users = require('../../seed-data/users.json')
const products = require('../../seed-data/products.json')
const customers = require('../../seed-data/customers.json')

async function seedUsers() {
    let created = 0
    for(const data of users){
        const hashed = await bcrypt.hash(data.password, config.bcryptRounds)
        const [, isNew] = await User.findOrCreate({
            where: {email: data.email},
            defaults: {...data, password: hashed}
        })
        if(isNew) created++
    }
    return created
}

async function seedProducts() {
    let created = 0
    for(const data of products){
        const [, isNew] = await Product.findOrCreate({
            where: {name: data.name},
            defaults: data
        })
        if(isNew) created++
    }
    return created
}

async function seedCustomers() {
    let created = 0
    for(const data of customers){
        const [, isNew] = await Customer.findOrCreate({
            where: {email: data.email},
            defaults: data
        })
        if(isNew) created++
    }
    return created
}

async function main() {
    const newUsers = await seedUsers()
    const newProducts = await seedProducts()
    const newCustomers = await seedCustomers()

    console.log('Seed kész. Új sorok táblánként:')
    console.log(`  Users:     ${newUsers}`)
    console.log(`  Products:  ${newProducts}`)
    console.log(`  Customers: ${newCustomers}`)
}

main().catch(err => {
    console.error('Hiba a seed futtatása közben:', err)
    process.exitCode = 1
})
.finally(() => sequelize.close())