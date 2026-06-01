const express = require('express')
const path = require('path')
const hbs = require('hbs')
const app = express()
const forecast = require('./utils/forecast')
const geocode = require('./utils/geocode')

const publicdirectorypath = path.join(__dirname, '../public/')
const viewPath = path.join(__dirname, '../templates/views')
const partialPath = path.join(__dirname, '../templates/partials')

app.use(express.static(publicdirectorypath))
app.set('view engine', 'hbs')
app.set('views', viewPath)
hbs.registerPartials(partialPath)
const name = 'Anirudh'

app.get('', (req, res) => {
    res.render('home', {
        title: 'Home',
        name

    })
})

app.get('/about', (req, res) => {
    res.render('about', {
        title: 'About',
        name
    })
})

app.get('/help', (req, res) => {
    res.render('help', {
        title: 'Help Page',
        message: 'My website is not working',
        name
    })
})

app.get('/weather', (req, res) => {
    const address = req.query.address

    if (!address) {
        return res.send({
            error: 'Please enter the address query'
        })
    }

    forecast(address,(error,data)=>{
        res.send({
            data
        })

    })

})

app.get('/help/*splat', (req, res) => {
    res.render('404', {
        title: 'Help 404',
        errorMessage: 'Help article not found',
        name: 'Anirudh'
    })
})

app.use((req, res) => {
    res.status(404).render('404', {
        title: '404',
        name: 'Anirudh',
        errorMessage: 'Page not found'
    })
})
app.listen(3000, () => {
    console.log('server is running on port 3000')
})