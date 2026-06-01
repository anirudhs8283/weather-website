console.log('client side js is working ')



const weatherform = document.querySelector('form')
const search = document.querySelector('input')
const messageone = document.querySelector('#message-1')
const messagetwo = document.querySelector('#message-2')

// messageone.textContent = 'from js'

weatherform.addEventListener('submit', (e) => {
    e.preventDefault()
    messageone.textContent = 'loading..'
    const location = search.value
    console.log(location)
    fetch(`http://localhost:3000/weather?address=${location}`).then((response) => {
        response.json().then((data1) => {
            if (data1.error) {

                messageone.textContent = 'Invalid location'
                messagetwo.textContent = data1.error
            }
            else {
                messageone.textContent = data1.data.weather_description
                messagetwo.textContent = data1.data.latitude
            }
        })
    })


})