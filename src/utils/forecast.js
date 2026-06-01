const request = require('request')



function forecast(address , callback) {
    const url = `http://api.weatherstack.com/current?access_key=e19cea303e157fa47dcc32b3190aa415&query=${address}`

    request({ url, json: true }, (error, response) => {
        if (error) {
            return callback('It seems like you are not connected to the internet. Please check again later!', undefined)
        }

        if (response.body.error) {
            return callback(response.body.error.info, undefined)
        }

        callback(undefined, {
            temperature: response.body.current.temperature,
            weather_description: response.body.current.weather_descriptions[0],
            latitude : response.body.location.lat,
            longitude : response.body.location.lon
           
        })
    })
}

module.exports = forecast