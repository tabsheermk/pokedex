## Pre-requisites

The backend setup doesn't need anything can run it as a normal spring boot project

The frontend needs an env variable called ```VITE_APP_BACKEND_URL```
which is just the port on which backend is running, I have set it as ```8888```. So just setup the .env file as follows:

### .env

```
VITE_APP_BACKEND_URL=http://localhost:8888
```

