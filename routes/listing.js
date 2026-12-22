const express = require("express");
const router = express.Router();

const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const {isLoggedIn,isOwner,validateListing} = require("../middleware.js");
const listingController= require("../controllers/listings.js");

const{storage} = require("../cloudConfig.js");
const multer  = require('multer');
const upload = multer({ storage });

//index route , add route
router.route("/")
.get(wrapAsync(listingController.index))
.post(validateListing,isLoggedIn,upload.single("listing[image][url]"),
    wrapAsync(listingController.addListing));


//create route
router.get("/new",isLoggedIn,listingController.renderNewFrom);

//show route ,update route,delete route
router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(validateListing,isLoggedIn,isOwner,upload.single("listing[image][url]"),wrapAsync(listingController.updateListing))
.delete(isLoggedIn,isOwner,wrapAsync(listingController.deleteListing));

//edit route
router.get("/:id/edit",validateListing,isLoggedIn,isOwner,wrapAsync(listingController.editListing));

module.exports = router;