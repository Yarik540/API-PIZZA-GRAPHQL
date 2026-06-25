import {db} from '../config/db-connection.js';

const pizzaResolver ={
    Query: {
        Pizza(root, {id}){
            if(id==undefined){
                return db.any('SELECT * FROM pizzas');
            }
            else{
                return db.any('SELECT * FROM pizzas WHERE piz_id = $1', [id]);
            }
        }
    }
}

export default pizzaResolver;
