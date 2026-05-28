const Category =
require("../models/Category");

// GET

exports.getCategories =
async (req,res)=>{

try{

const categories =
await Category.find();

res.json(categories);

}catch(error){

res.status(500).json({
message:error.message
});

}

};

// ADD

exports.addCategory =
async (req,res)=>{

try{

const category =
await Category.create({
name:req.body.name
});

res.json(category);

}catch(error){

res.status(500).json({
message:error.message
});

}

};

// DELETE

exports.deleteCategory =
async (req,res)=>{

try{

await Category.findByIdAndDelete(
req.params.id
);

res.json({
message:"Deleted"
});

}catch(error){

res.status(500).json({
message:error.message
});

}

};