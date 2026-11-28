const {sequelize} = require('../models')

async function main() {
    await sequelize.sync()
    console.log('Táblák létrehozva.')
    await sequelize.close()
}

main().catch(err => {
    console.error(err)
    process.exit(1)
})