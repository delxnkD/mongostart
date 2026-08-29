const mongoose = require('mongoose');
const Employee = require('./employee');

const uri =  "mongodb://root:xDF8Mt0bnULLw03eFjsiavFv@172.21.143.147:27017";

mongoose.connect(uri,{'dbName':'employeeDB'});

Employee.find().then((data)=>{
            console.log(data);
            mongoose.connection.close()
        })
