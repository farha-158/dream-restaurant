const router=require('express').Router()
const dishController=require('../controller/dish.controller')

router.get('/allProdect',dishController.getAllProduct)
router.get('/filterWithPriceOrCalories/:filter',dishController.filterAllDishWithPriceOrCalories)
router.get('/filterWithCategory/:category',dishController.showCategory)

router.get('/allCount',dishController.getAllCount)
router.get('/average',dishController.getAverage)
router.get('/maxPrice',dishController.getMaxPrice)
router.get('/minPrice',dishController.getMinPrice)
router.get('/highCalories',dishController.getHighCalories)
router.get('/leastCalories',dishController.getLeastCalories)
router.get('/RandomDish',dishController.getRandomDish)


router.post('/createProduct',dishController.createProduct)


module.exports=router