
const getDataFromAPI = async () => {
    const apiUrl = "/api/pets.json";
    const res = await fetch(apiUrl);

    return res.json();
};

export default getDataFromAPI;