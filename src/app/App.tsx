import { AppRouter } from "./AppRouter"
import { AppProviders } from "./providers/AppProviders"

export const App = () => {
  return (
    <AppProviders>
        <AppRouter/>
    </AppProviders>
  )
}
