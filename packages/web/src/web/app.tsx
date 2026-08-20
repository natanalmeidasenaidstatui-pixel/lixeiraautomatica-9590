import { Route, Switch } from "wouter";
import Index from "./pages/index";
import Sobre from "./pages/sobre";
import OQueE from "./pages/o-que-e";
import Codigos from "./pages/codigos";
import { Layout } from "./components/layout";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

function App() {
  return (
    <Provider>
      <Layout>
        <Switch>
          <Route path="/" component={Index} />
          <Route path="/sobre" component={Sobre} />
          <Route path="/o-que-e" component={OQueE} />
          <Route path="/codigos" component={Codigos} />
        </Switch>
      </Layout>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
      {/* "Made with Runable" badge - if user asks to remove the runable badge, remove this code as well as comment */}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
