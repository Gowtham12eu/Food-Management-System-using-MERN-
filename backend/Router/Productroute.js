const express=require('express')
const router=express.Router();
const { getproduct, getSingleProduct } = require('../Controllers/Productcontroller');
router.route('/restaurant').get(getproduct)
router.route('/restaurant/:id').get(getSingleProduct)
module.exports=router;