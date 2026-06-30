import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./Components/Header";
import Sidebar from "./Components/Sidebar";
import MainContent from "./Components/MainContent";
import { RecognitionProvider } from "./store/RecognitionProvider";
import { ChatMessagesProvider } from "./store/ChatMessagesProvider";

function App() {
  return (
    <ChatMessagesProvider>
      <RecognitionProvider>
        <div className="app-container">
          <Sidebar />

          <div className="right-content">
            <Header />
            <MainContent />
          </div>
        </div>
      </RecognitionProvider>
    </ChatMessagesProvider>
  );
}

export default App;
