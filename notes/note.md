![alt text](Screenshot%20from%202026-12-01%2013-29-23.png)

server - client - server components - this is known as composition pattern
fetchData - most of the cases - jodi kono beshi problem na hoi - useEffect therwise  
access backend - resources - always server
access token + api keys
large dependencies on server - like the code for markdown processing - most third part libraries

interactivity - always client - click, hover and scroll triggers
react hooks - always client components
browser only apsis - client - geolocation api and navigator
custoom hooks - always cliens
clss components - clients - when encessary !

### server component pattern

sharing data between clients -
server to server comp - props drilling or context or redux - only for context - server has no context
we have a function that getsData in server - wither by fetch or database - this is done in parent components !
getData() function can be called directly in the 8th child's component using the same function directly ! deduplication
or if it is mot fetching we can use the cache function
server to server - no need to pass by components
to use cache
import cache from react and wrap this shit function ! - data ekbar e pulling - only when we change the parameters of getData()
cache milbena
this wouuld then fetch again from database

### server code client expose na kora

by default - env variables are never exposed to clients
next_public prefix to use any env variables in clients
NEXT_PUBLIC_TIMER and not just TIMER
server-only -
third-party pacjages and providers - for example shadCN Ui - cannot be a server component - how to implement in these client components
3rd party package - shadCN - make "use client" - if the author does not write it as use client (can happen sometimes)

### context providers

rootlayout e context import kora jabena as context is a server components
createContext is not supported in server components
create a separate file for context provider and Context(export const ThemeContext = createContext({})) - root layout e ThemeProvider import korta jabe

## Client Components

React tree
make sure that they are mostly in the leafnode of the react tree - example buttons in react tree
