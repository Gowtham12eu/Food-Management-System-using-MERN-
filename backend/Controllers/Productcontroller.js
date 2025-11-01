const productModel = require('../Modules/ProductModule');

exports.getproduct = async (req, res, next) => {
  const query=req.query.keyword?
  {foodname:{
    $regex:req.query.keyword,$options:'i'
  }}:{}
  const products = await productModel.find(query);
  res.json({
    products
  });
};

exports.getSingleProduct = async (req, res, next) => {
  try {
    const product = await productModel.findById(req.params.id);
    res.json({
      success: true,
      product
    });
  } catch (error) {
    console.log(error);
  }
};
