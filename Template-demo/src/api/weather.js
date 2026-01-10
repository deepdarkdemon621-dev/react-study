import request from "./request";

export function getWeather() {
    return request.get('');
}

// export function getWeatherById(id) {
//     return request.get(`/users/${id}`);
// }

// export function createWeather(data) {
//     return request.post('/users', data);
// }