//CommonJS, every file is a module (by default)
//Modules - Encapsulated code (only share minimum)

//Requiring the exported object from 4-names.js
const names = require("./4-names");
//Requiring the exported function from 5-utiils.js
const sayHi = require("./5-utiils");
//Requiring the exported object from 6.alternative-flavor.js
const data = require("./6-alternative-flavor");
require("./7-mind-grenade"); //just running the file

sayHi("susan");
sayHi(names.john);
sayHi(names.peter);
