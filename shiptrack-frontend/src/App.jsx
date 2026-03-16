import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { publicRoutes } from "@routes/Routes";
import { Fragment } from "react";
import GlobalProviders from "@context/GlobalProviders";
import { Notification } from "./components";

function App() {
  return (
    <Router>
      <GlobalProviders>
        <div className="App">
          <Notification />
          <Routes>
            {/* Public routes */}
            {publicRoutes.map((route, index) => {
              const Page = route.Page;
              let Layout = Fragment;

              if (route.Layout) {
                Layout = route.Layout;
              } else {
                Layout = Fragment;
              }

              return (
                <Route
                  key={index}
                  path={route.path}
                  element={
                    <Layout>
                      <Page />
                    </Layout>
                  }
                />
              );
            })}
          </Routes>
        </div>
      </GlobalProviders>
    </Router>
  );
}

export default App;
