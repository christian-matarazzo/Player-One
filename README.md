# This site will be a video games database, where gamers can search for hot realease, upcoming games, search games by name initialy. I will use the RAWG API to get data about games. The Frontend will be build with Vite+React. I will try to build a backend in Node.js and Express in second phase of the project, but for now I will fetch the API on the Frontend.


## PHASE 1 :

- Vite + React installation ✅
- Axios installation ✅
- .env file creation with API key ✅
- .env.example file creation for git ✅
- add .env to .gitignore ✅
- polish the files structure and remove unnecessary files ✅
- create an API folder with a Rawg.js file that has axios instance with base URL and API key parameter ✅


## PHASE 2 :

- Create an input field and a button to search for games by name on a Navbar component ✅
- Make the logic to fetch data from the API and populate an array of games with the results ✅
- Make refactoring adding logic to App.jsx and passing the games array as a prop to the Navbar component ✅
- Create a List.jsx component that will receive the array of games as a prop and render a list of cards with the game name and image ✅
- Add card style ✅
- Add Filter component to make user search by Genres on a select ✅
- Add Filter logic and make it work ✅

## CONSIDERATION :

From here, the main site functionality are working. My target was to make a site that can recive a JSON file by API with games data inside, make user search by name initially, and then from genre.
I will work on the implementation of hot features from here on.

### TO DO LIST :

- Make Home Page
- Add other filter logic
- Make a dropdown on search
- Make single game card with all the infos
- Try to make a logged user state to put prefered games in
- Rework style
- Rework logo