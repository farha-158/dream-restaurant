const modelDish = require('../model/dish.model');

exports.createProduct=async(req,res)=>{
    try {

        let newProduct = await modelDish.createNewDish(req.body) 
        
        res.json(newProduct);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
exports.getAllProduct = async (req, res) => {
    try {
        let allProduct = await modelDish.readAllDish(); 
        res.json(allProduct);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.filterAllDishWithPriceOrCalories = async (req, res) => {
    try {
        
        let { filter } = req.params;

        let filterDish = await modelDish.filterDish(filter);
        res.json(filterDish);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.showCategory = async (req, res) => {
    try {
        let { category } = req.params;
        let showcategory = await modelDish.showCategory(category);
        res.json(showcategory);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAllCount=async(req,res)=>{
    try {
        let allCount=await modelDish.countAllDish()
        res.json(allCount)
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getAverage=async(req,res)=>{
    try {
        let average=await modelDish.getAveragePrice()
        res.json(average)
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getMaxPrice=async(req,res)=>{
    try {
        let max=await modelDish.MaxPrice()
        res.json(max)
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getMinPrice=async(req,res)=>{
    try {
        let min=await modelDish.MinPrice()
        res.json(min)
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getHighCalories=async(req,res)=>{
    try {
        let high=await modelDish.HighCalories()
        res.json(high)
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getLeastCalories=async(req,res)=>{
    try {
        let least=await modelDish.LeastCalories()
        res.json(least)
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}


exports.getRandomDish=async(req,res)=>{
    try {
        let least=await modelDish.RandomDish()
        res.json(least)
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}