# Further Discussion

## Frontend

* The UI has no styling. I added some basic styles around the table for readability. I would have added an expanding tab on the Specialties column to keep the table compact.
* I have no issue with using CSS tables, but Flexbox (or even a Grid) lends itself to responsive layouts across different viewports.
* The reset search button should clear the text box and not just the filtered results.
* The current setup of the `onChange()` function works by having the entire Advocate table returned to the UI. It's responsive since `useEffect()` is set to execute only once, but it's potentially requesting a lot of data.
  * The app could use pagination so the UI only handles _n_ results at a time.
  * The app could also present the user properties (e.g., first name, last name, etc.) to select and search on.
  * Having `onChange()` call the backend each time would need a debounce function to prevent excessive calls to the database. Changing the function to execute with a search button works as well.
 

## Backend

* I have PostgreSQL running v13 on my machine. Even with the recommended steps to upgrade, I couldn't get v18 to work through Docker. 
* I turned `route.ts` into a rudimentary controller. It was already serving data to the frontend much like a controller, so I didn't want to change it too much.
* Though there isn't any business logic, `AdvocateService.ts` would function as the service layer between the controller and the database.
* `getAdvocatesByPage()` is a mock of how to return paginated Advocate data to the frontend.
* `getAdvocatesFullSearch()` is a way to exhaustively search the Advocate table rather than using `select * from Advocate`. There are a few ways to help with performance in this case.
  * Postgres has GIN indexes that can be used to search for partial text matches across all columns. It is essentially a performant indexed table scan.
  * Postgres also has multicolumn indexes. These are efficient when searching in the same order as the columns are indexed. 