import { isNullableType } from 'graphql';
import {db} from '../config/db-connection.js';

const pizzaResolver ={
    Query: {
        Pizza(root, {id}){
            try {
                if(id==undefined){
                    return db.any('SELECT * FROM pizzas order by 1 desc');
                }
                else{
                    return db.any('SELECT * FROM pizzas WHERE piz_id = $1', [id]);
                }
            } catch (error) {
                return error;
            }
        }
    },
    pizzas:{
        async ingredients (pizzas){
            const response = await db.any(`select * 
	            from pizzas p, pizza_ingredients p_i, ingredients i
	            WHERE p_i.piz_id = $1
		        and p_i.piz_id = p.piz_id 
		        and p_i.ing_id = i.ing_id;`,
            [pizzas.piz_id]);
            return response
        },
        async piz_total_calories (pizzas){
            const response = await db.any(`select  sum(p_i.pi_portion * i.ing_calories) as piz_total_calories
	            from pizzas p, pizza_ingredients p_i, ingredients i
	            where 	p.piz_id = $1 
		        and p_i.piz_id = p.piz_id 
		        and p_i.ing_id = i.ing_id
		        group by p.piz_id`,
                    [pizzas.piz_id]);

            if(response.length === 0 || response[0].piz_total_calories === null){
                return 0
            }
            
            return response[0].piz_total_calories
        }
    },
    Mutation:{
        async createPizza(root, {pizza}){
            try {
                if (pizza===undefined) {
                    return null;
                } else {
                    const response = await db.one(`INSERT INTO pizzas(
                        piz_name, piz_origin)
                        VALUES ($1, $2)
                        RETURNING *;`,
                        [pizza.piz_name, pizza.piz_origin]);
                    return response;
                }
            } catch (error) {
                return error
            }
        },
        async updatePizza(root, {pizza}){
            try {
                if (pizza===undefined) {
                    return null;
                } else {
                    const response = await db.one( `UPDATE pizzas
                        SET piz_name = $2,
                        piz_origin = $3,
                        piz_state = $4
                        WHERE piz_id = $1::int
                        returning *;`,
                        [pizza.piz_id, pizza.piz_name, pizza.piz_origin, pizza.piz_state]);
                    return response;
                }
            } catch (error) {
                return error
            }
        },
        async deletePizza(root, piz_id){
            try {
                if (piz_id===undefined) {
                    return null;
                } else {
                    const response = await db.one( `DELETE FROM pizzas
                        WHERE piz_id = $1::int
                        returning*;`,
                    [piz_id.piz_id]);
                    return response;
                }
            } catch (error) {
                return error
            }
        }

    }
}

export default pizzaResolver;
