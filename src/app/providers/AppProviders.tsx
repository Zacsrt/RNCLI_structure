import { NavigationContainer } from '@react-navigation/native';
import { QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { RootNavigator } from '../../navigation/RootNavigator';
import { queryClient } from '../../services/queryClient';
import { store } from '../../store/store';

export function AppProviders() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </QueryClientProvider>
    </Provider>
  );
}
