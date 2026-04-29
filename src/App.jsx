import Home from "./pages/Home";
import { CourseProvider } from "./context/CourseContext";

const App = () => {
  return (
    <CourseProvider>
      <Home />
    </CourseProvider>
  );
};

export default App;