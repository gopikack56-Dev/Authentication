import axios from 'axios';

const url1 = "http://localhost:5194/User/all";

export async function fetchData() {

    try {
        const response = await axios(url1);
        return response.data;

    }
    catch (error) {
        console.log(error.response);
    }
}

const url2 = "http://localhost:5194/User/Data";

export async function fetchMessage() {
    try {
        const response = await axios(url2);
        return response.data;

    }
    catch (error) {
        console.log(error.response);
    }
}




