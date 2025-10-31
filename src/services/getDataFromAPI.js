
const getDataFromAPI = async (fileName) => {
    const apiUrl = `/api/${fileName}`;
    const res = await fetch(apiUrl);

    return res.json();
};

export default getDataFromAPI;