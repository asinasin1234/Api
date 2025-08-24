
 export const url = "https://jsonplaceholder.typicode.com/users";

export const fetchUser = async () => {
  const response = await fetch(url);
  const res = await response.json();

  const filteredRes = res.slice(0, 5);
  return filteredRes;
  
};






