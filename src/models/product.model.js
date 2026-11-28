const {DataTypes} = require('sequelize');
const sequelize = require('../db/sequelize')

const Product = sequelize.define('Product', {
    name : {type: DataTypes.STRING(100), allowNull: false},
    price : {type: DataTypes.INTEGER(1000000), allowNull: false},
    stock : {type: DataTypes.INTEGER(1000), defaultValue: 0},
    category : {type: DataTypes.STRING(100)},
    description : {type: DataTypes.TEXT(5000)}   
})

module.exports = Product