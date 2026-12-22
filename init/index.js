const mongoose = require('mongoose');
const Listing = require("../models/listing.js");
const {data} = require("./data.js");

main().then((res)=>{
    console.log("connection successful");
}).catch(err =>
     console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

const initDB = async () => {
    await Listing.deleteMany({});

    const updatedData = data.map((obj) => ({
        ...obj,
        owner: "6ae19c6996b6256289af81fe"
    }));

    await Listing.insertMany(updatedData);

    console.log("Data inserted successfully");
};

initDB();