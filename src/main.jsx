import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Route, Routes } from "react-router-dom";
import { AppProvider } from "./store";
import Layout from "./components/Layout";
import Roadmap from "./pages/Roadmap";
import NodePage from "./pages/NodePage";
import TopicPage from "./pages/TopicPage";
import Topics from "./pages/Topics";
import Plan from "./pages/Plan";
import Drill from "./pages/Drill";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import "./styles.css";

// HashRouter keeps deep links working on GitHub Pages without server rewrites.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Roadmap />} />
            <Route path="node/:id" element={<NodePage />} />
            <Route path="topic/:id" element={<TopicPage />} />
            <Route path="topics" element={<Topics />} />
            <Route path="plan" element={<Plan />} />
            <Route path="drill" element={<Drill />} />
            <Route path="about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </HashRouter>
    </AppProvider>
  </StrictMode>
);
