const request = require('request')

const geocode = (address, callback) => {
    

    request({ url, json: true }, (error, response) => {
        if (error) {
            return callback('Unable to connect to location services.', undefined)
        }

        if (response.body.error) {
            return callback(response.body.error.info, undefined)
        }

        callback(undefined, {
            latitude: response.body.location.lat,
            longitude: response.body.location.lon,
            
        })
    })
}

module.exports = geocode