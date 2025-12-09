import { SidebarProvider } from "./components/ui/sidebar";
import { Separator } from "./components/ui/separator";
import { ThemeProvider } from "./components/theme.provider";
import AppSidebar from "./components/AppSidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <SidebarProvider>
        <AppSidebar />
        <main className="w-full">
          <Navbar />
          <Separator />
          <Dashboard />
        </main>
      </SidebarProvider>
    </ThemeProvider>
  );
}

export default App;
