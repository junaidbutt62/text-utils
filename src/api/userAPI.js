
const getUsers = async () => {

    const response =  fetch("https://jsonplaceholder.typicode.com/users", {
        method:"GET",
    })

  return (await response).json()
}

export default getUsers;
