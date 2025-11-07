const cookDish=require('./chef');
const serveDish=require('./Waiter');
const dish=cookDish('Pizza');
serveDish(dish);
console.log('customer is happy');

