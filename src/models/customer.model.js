const {DataTypes} = require('sequelize');
const sequelize = require('../db/sequelize')

const Customer = sequelize.define('Customer', {
    name : {type: DataTypes.STRING(100), allowNull: false},
    email: {type: DataTypes.STRING(150), allowNull: false, unique: true,
        validate: {isEmail: {msg: 'Érvénytelen email cím'}}},
    phone : {type: DataTypes.STRING(100)},
    city : {type: DataTypes.STRING(100)},
    address : {type: DataTypes.STRING(150)}
})

module.exports = Customer