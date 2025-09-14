const mongoose = require('mongoose');

let schemaMongoose = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    calories: { type: Number, required: true },
    category: { 
        type: String, 
        required: true, 
        enum: ['Pizza', 'Burger', 'Pasta', 'Salad', 'Dessert', 'Drink'] 
    }
});

const Dish = mongoose.model('Dish', schemaMongoose);

// CRUD

// Create
exports.createNewDish = async (data) => {
    try {
        let newDish = new Dish(data);
        let savedDish = await newDish.save();   
        return savedDish;
    } catch (err) {
        console.log(err)
        throw err;
    }
};

// Read All
exports.readAllDish = async () => {
    try {
        let allDish = await Dish.find();
        return allDish;
    } catch (err) {
        throw err;
    }
};

// Filter
exports.filterDish = async (filter) => {
    try {
        let filterDish;
        if (filter === 'price') {
            filterDish = await Dish.find().sort({ price: -1 });   
        } else if (filter === 'calories') {
            filterDish = await Dish.find().sort({ calories: -1 }); 
        }
        return filterDish;
    } catch (err) {
        throw err;
    }
};

exports.showCategory = async (category) => {
    try {
        let showCategory = await Dish.find({ category });
        let countAll = await Dish.countDocuments();
        let countCategory = await Dish.countDocuments({ category });

        let pre = (countCategory / countAll) * 100;

        return { 
            dishes: showCategory, 
            countCategory:countCategory,
            percentage: pre 
        };
    } catch (err) {
        throw err;
    }
};

exports.countAllDish=async()=>{
    try {
        
        let countAll = await Dish.countDocuments();

        return countAll
    } catch (err) {
        throw err;
    }
};

exports.getAveragePrice = async () => {
    try {
        let result = await Dish.aggregate([
            {
                $group: {
                    _id: null,                
                    avgPrice: { $avg: "$price" }  
                }
            }
        ]);

        return result[0]?.avgPrice || 0;   
    } catch (err) {
        throw err;
    }
};

exports.MaxPrice = async () => {
    try {
        let result = await Dish.findOne().sort({ price: -1 });;

        return result;   
    } catch (err) {
        throw err;
    }
};


exports.MinPrice = async () => {
    try {
        let result = await Dish.findOne().sort({ price: 1 });

        return result 
    } catch (err) {
        throw err;
    }
};


exports.HighCalories = async () => {
    try {
        let result = await Dish.findOne().sort({ calories: -1 });

        return result 
    } catch (err) {
        throw err;
    }
};


exports.LeastCalories = async () => {
    try {
        let result = await Dish.findOne().sort({ calories: 1 });

        return result  
    } catch (err) {
        throw err;
    }
};

exports.RandomDish = async () => {
    try {
        let result = await Dish.aggregate([
            { $sample: { size: 1 } } 
        ]);

        return result[0] || null;
    } catch (err) {
        throw err;
    }
};

