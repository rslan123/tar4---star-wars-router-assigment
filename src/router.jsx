import { createBrowserRouter } from 'react-router-dom';
import Layout from './layout'; 
import Home from './Home';
import About from './About';
import Characters from './Characters';
import CharacterDetails from './CharacterDetails';
import NotFound from './NotFound'; 

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "about",
        element: <About />
      },
      {
        path: "characters",
        element: <Characters />
      },
      {
        path: "characters/:id",
        element: <CharacterDetails />
      },
      {
        path: "*",
        element: <NotFound />
      }
    ]
  }
]);

export default router;