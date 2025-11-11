
export const getUsers = async () => {

    const response =  fetch("https://jsonplaceholder.typicode.com/users", {
        method:"GET",
    })

  return (await response).json()
}

export const getRandomUser = async () => {

  const res = fetch("https://randomuser.me/api/", 
    {method:"GET"},
  )
  return (await res).json()
}
