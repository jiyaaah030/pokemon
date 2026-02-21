# Pokemon Finder 🔍

A simple and fun web application that allows you to search for your favorite Pokemon and view their sprite and type information!

## Features

- **Search Pokemon**: Enter any Pokemon name to find information about it
- **Display Sprite**: Shows the Pokemon's front sprite image
- **Type Information**: Displays the Pokemon's type(s)
- **Error Handling**: User-friendly error messages for invalid Pokemon names
- **Beautiful UI**: Clean and responsive design with decorative elements

## How to Use

1. Open `index.html` in your web browser
2. Enter a Pokemon name (e.g., "pikachu", "charizard", "bulbasaur")
3. Click the "Search" button
4. View the Pokemon's sprite and type information!

## Technologies Used

- **HTML5**: Structure of the application
- **CSS3**: Styling and responsive design
- **JavaScript (ES6+)**: Fetch API for making HTTP requests
- **PokeAPI**: Free Pokemon API for fetching Pokemon data

## API Reference

This project uses the [PokeAPI](https://pokeapi.co/) - A free REST API for Pokemon data.

- Base URL: `https://pokeapi.co/api/v2/pokemon/{name}`
- Returns: Pokemon name, sprite image, and type information

## Project Structure

```
pokemon/
├── index.html    # Main HTML file
├── index.js      # JavaScript logic for fetching Pokemon data
├── styles.css    # CSS styling
└── README.md     # This file
```

## Supported Pokemon

The application can search for any Pokemon from the original Pokemon series (Gen 1-9), including:

- Original 151 (Bulbasaur to Mew)
- And thousands more from all generations!

## License

This project is for educational purposes and uses the PokeAPI which is free to use.

---

Made with ❤️ for Pokemon fans!
