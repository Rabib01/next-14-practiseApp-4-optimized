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
serializable - server to client composition props passing
server - client props passing - no jsx - no functions - no clients
serialize kora jacchena - FETCH DATA ON CLIENT

### interleaving server and client components

age video te kora hoise - how server and client and server inside client works !
client er pet e thakte pare or passed as props - cannot import server in clients.
it is not just the client that dies not know how their childrens are rendered or even what they are
themeProvider is a client component - however server components will not be able to use its context !

## Images

must have alt tags
width - ditei hobe - required props - witdth height src alt
div - 1000 x 500 px - image width how ? - do a static import -
do a static react import - can put in that div Image src -{static_imported_image}
gives us a custom url when we open image in a new tab
div - choto - overflow - hidden - fill prop of Image = true and parent div has overflow
also make use of object-contain or object-cover on tailwind of Image component
Most OF the Time USe Static Imports for local imports
for url imports of image - from a different website - bahirer theke image ana onek risky - not a good strategy
must configure in nextjs config file
Take help from docs for syntax and code of module imports and configure the hostname
restart server as the config file has changed !
fill diye parent div ja mon chai dite parbo h-xxx w-xxx
loader prop !
![alt text](Screenshot%20from%202026-12-01%2015-49-32.png)
loader use korle use server use kora lagbe !
sizes - different breakpoints er jonno !
sizes is automaticall responsive
![alt text](Screenshot%20from%202026-12-01%2015-52-37.png)
props er maddhome use kortese instad of using it inside of HTML
priority - true - lazy loading and preloaded
LCP - contentful paint - first content that a person sees when they enter a website !
sob lazy load korte gele site slow hoye javbe
placeholder image - blurry image - skeleton image - empty of blurry or data:image:
![alt text](/notes/Screenshot%20from%202026-12-01%2015-57-08.png)
![alt text](/notes/Screenshot%20from%202026-12-01%2015-58-35.png)
styled componts - makes good for organiation - but app becomes slow !

client image o create kora jabe <MyImage> - part of onLoading
dont use lazy use loading = lazy
unoptimized - for some images - sees the full image in raw hd format
can also use regex
can keep images in our own servers and use domains:[]
use a loader.js file in case we want it to be done within suspense !
if you know the expected device of users - use deviceSizes :[] or imageSize:[]
formats - default - webp or avif - 20% longer to encode - 20% compressed
images can also be cached 1
disableStaticImages
theme obujai detect kore light and dark image o cerate kora jabe !

## Font optimization

all of them s inside next/font
next library
on root layout file

```javascript
import { Roboto } from "next/font/google";

const roboto = Roboto({
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

//   html
classname={roboto.className}
```

always try to use variable fonts
variable fonts - weights are not needed
use array for multiple font weights
font name with spave Roboto Mono use underscore - Roboto_Mono
use next/font/local for fonts that are not on google or customized fonts
![alt text](/notes/Screenshot%20from%202026-12-01%2016-54-51.png)
for multiple fonts
![alt text](/notes/Screenshot%20from%202026-12-01%2016-55-41.png)
Preloaing - for fonts - dont need to understand this shit - for now !
