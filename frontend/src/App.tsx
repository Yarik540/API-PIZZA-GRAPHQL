import { gql, useQuery } from '@apollo/client'

const GET_PIZZAS = gql`
  query {
    Pizza {
      piz_id
      piz_name
      piz_origin
      piz_state
      piz_total_calories
      ingredients {
        ing_id
        ing_name
        pi_portion
        ing_calories
        ing_state
      }
    }
  }
`

export default function App() {
  const { loading, error, data } = useQuery(GET_PIZZAS)

  if (loading) return <p>Cargando...</p>
  if (error) return <p>Error: {error.message}</p>

  return (
    <div>
      <h1>Listado de Pizzas</h1>
      <ul>
        {data.Pizza.map((pizza: any) => (
          <li key={pizza.piz_id}>
            <strong>{pizza.piz_name}</strong> ({pizza.piz_origin})  
            - Estado: {pizza.piz_state ? 'Activa' : 'Inactiva'}  
            - Calorías: {pizza.piz_total_calories}
            <ul>
              {pizza.ingredients.map((ing: any) => (
                <li key={ing.ing_id}>
                  {ing.ing_name} ({ing.pi_portion} porción) - {ing.ing_calories} cal
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}
