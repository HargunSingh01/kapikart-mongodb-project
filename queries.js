


use("kapikart_db")
switched to db kapikart_db
db.products.find({ origin: "Chikmagalur", stock_units: { $gt: 0 } }, { _id: 0, name: 1, roast: 1, price_inr: 1, stock_units: 1 }).sort({ price_inr: -1 })
{
  name: 'Ratnagiri Honey Process',
  roast: 'light',
  price_inr: 640,
  stock_units: 19
}
{
  name: 'Baba Budangiri Single Estate',
  roast: 'medium',
  price_inr: 480,
  stock_units: 35
}
{
  name: 'South Indian Filter Kaapi Blend',
  roast: 'dark',
  price_inr: 440,
  stock_units: 48
}
db.orders.countDocuments({ status: "delivered" })
db.orders.countDocuments({ status: "shipped" })
3
db.orders.find({ "customer.city": "Bengaluru" }, { _id: 1, status: 1, total_amount_inr: 1, "customer.name": 1 })
{
  _id: 'ORD-202612-101',
  status: 'delivered',
  total_amount_inr: 960,
  customer: {
    name: 'Ananya Rao'
  }
}
{
  _id: 'ORD-202612-106',
  status: 'shipped',
  total_amount_inr: 1120,
  customer: {
    name: 'Vikram Nair'
  }
}
{
  _id: 'ORD-202612-107',
  status: 'cancelled',
  total_amount_inr: 1040,
  customer: {
    name: 'Ananya Rao'
  }
}
db.orders.aggregate([{ $unwind: "$items" }, { $lookup: { from: "products", localField: "items.sku_id", foreignField: "_id", as: "product" } }, { $unwind: "$product" }, { $project: { _id: 1, city: "$customer.city", coffee_name: "$product.name", qty: "$items.qty", line_total: { $multiply: ["$items.qty", "$items.unit_price_inr"] } } }])
{
  _id: 'ORD-202612-101',
  city: 'Bengaluru',
  coffee_name: 'Baba Budangiri Single Estate',
  qty: 2,
  line_total: 960
}
{
  _id: 'ORD-202612-102',
  city: 'Pune',
  coffee_name: 'Coorg Monsoon Malabar',
  qty: 1,
  line_total: 520
}
{
  _id: 'ORD-202612-102',
  city: 'Pune',
  coffee_name: 'South Indian Filter Kaapi Blend',
  qty: 1,
  line_total: 440
}
{
  _id: 'ORD-202612-103',
  city: 'Mumbai',
  coffee_name: 'Araku Valley Organic Reserve',
  qty: 1,
  line_total: 590
}
{
  _id: 'ORD-202612-104',
  city: 'Delhi',
  coffee_name: 'Nilgiri Frost Peaberry',
  qty: 2,
  line_total: 1500
}
{
  _id: 'ORD-202612-105',
  city: 'Hyderabad',
  coffee_name: 'South Indian Filter Kaapi Blend',
  qty: 3,
  line_total: 1320
}
{
  _id: 'ORD-202612-106',
  city: 'Bengaluru',
  coffee_name: 'Ratnagiri Honey Process',
  qty: 1,
  line_total: 640
}
{
  _id: 'ORD-202612-106',
  city: 'Bengaluru',
  coffee_name: 'Baba Budangiri Single Estate',
  qty: 1,
  line_total: 480
}
{
  _id: 'ORD-202612-107',
  city: 'Bengaluru',
  coffee_name: 'Coorg Monsoon Malabar',
  qty: 2,
  line_total: 1040
}
{
  _id: 'ORD-202612-108',
  city: 'Mumbai',
  coffee_name: 'Araku Valley Organic Reserve',
  qty: 2,
  line_total: 1180
}
db.products.find({ origin: "Chikmagalur", stock_units: { $gt: 0 } }, { _id: 0, name: 1, roast: 1, price_inr: 1, stock_units: 1 }).sort({ price_inr: -1 })
{
  name: 'Ratnagiri Honey Process',
  roast: 'light',
  price_inr: 640,
  stock_units: 19
}
{
  name: 'Baba Budangiri Single Estate',
  roast: 'medium',
  price_inr: 480,
  stock_units: 35
}
{
  name: 'South Indian Filter Kaapi Blend',
  roast: 'dark',
  price_inr: 440,
  stock_units: 48
}
db.orders.countDocuments({ status: "delivered" })
4
db.orders.countDocuments({ status: "shipped" })
3
db.orders.find({ "customer.city": "Bengaluru" }, { _id: 1, status: 1, total_amount_inr: 1, "customer.name": 1 })
{
  _id: 'ORD-202612-101',
  status: 'delivered',
  total_amount_inr: 960,
  customer: {
    name: 'Ananya Rao'
  }
}
{
  _id: 'ORD-202612-106',
  status: 'shipped',
  total_amount_inr: 1120,
  customer: {
    name: 'Vikram Nair'
  }
}
{
  _id: 'ORD-202612-107',
  status: 'cancelled',
  total_amount_inr: 1040,
  customer: {
    name: 'Ananya Rao'
  }
}
db.products.find({ origin: "Chikmagalur", stock_units: { $gt: 0 } }, { _id: 0, name: 1, roast: 1, price_inr: 1, stock_units: 1 }).sort({ price_inr: -1 })
{
  name: 'Ratnagiri Honey Process',
  roast: 'light',
  price_inr: 640,
  stock_units: 19
}
{
  name: 'Baba Budangiri Single Estate',
  roast: 'medium',
  price_inr: 480,
  stock_units: 35
}
{
  name: 'South Indian Filter Kaapi Blend',
  roast: 'dark',
  price_inr: 440,
  stock_units: 48
}
db.orders.countDocuments({ status: "delivered" })
4
db.orders.countDocuments({ status: "shipped" })
3
Atlas atlas-12sdzt-shard-0 [primary] kapikart_db


