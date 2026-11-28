const {DataTypes} = require('sequelize');
const sequelize = require('../db/sequelize')

const User = sequelize.define('User', {
    name : {type: DataTypes.STRING(100), allowNull: false},
    email: {type: DataTypes.STRING(150), allowNull: false, unique: true,
        validate: {isEmail: {msg: 'Érvénytelen email cím'}}},
    password: {type: DataTypes.STRING(255), allowNull: false},
    role: {type: DataTypes.STRING(100), defaultValue: 'user'}
},
{
    defaultScope: {attributes: {exclude: ['password']}},
    scopes: {withPassword: {attributes: {}}} 
})

module.exports = User