import "./App.css";
import { ChatPanel } from "./components/chat/ChatPanel";
import { AppLayout } from "./components/layout/AppLayout";

function App() {
  return (
    <AppLayout>
      <ChatPanel />
    </AppLayout>
  );
}

export default App;
