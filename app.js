// const isNumber = require('is-number');
// console.log(isNumber("hi"))

var validator = require('validator');
const { default: isEmail } = require('validator/lib/isEmail');
validator.isEmail('foo@bar.com');
console.log(isEmail("test@test.com"))
console.log(isEmail("abcDE123"))