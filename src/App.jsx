import Products from "./components/Products";
import { Provider } from "react-redux";
import { store } from "./store";
import { BrowserRouter } from "react-router-dom";
import RouterConfig from "@/routes/index";
import Header from "./components/Header";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Header />
        <RouterConfig />
      </BrowserRouter>
    </Provider>
  );
}

export default App;
