import AuthInitializer from "./app/AuthInitializer.jsx";
import AppRouter from "./routes/AppRouter.jsx";

function App() {
  return (
    <AuthInitializer>
      <AppRouter />
    </AuthInitializer>
  );
}

export default App;
